#!/bin/bash
set -e

# Configuration
DOMAIN="englanti.rajalahti.me"
BUCKET_NAME="englanti-rajalahti-me"
REGION="eu-north-1"
HOSTED_ZONE_ID="" # Will be auto-detected

echo "🔧 Building the app..."
npm run build

echo "📦 Checking/Creating S3 bucket..."
if ! aws s3api head-bucket --bucket "$BUCKET_NAME" 2>/dev/null; then
    echo "Creating S3 bucket: $BUCKET_NAME"
    aws s3api create-bucket \
        --bucket "$BUCKET_NAME" \
        --region "$REGION" \
        --create-bucket-configuration LocationConstraint="$REGION"
fi

# Configure bucket for static website hosting
echo "🌐 Configuring bucket for static website hosting..."
aws s3 website "s3://$BUCKET_NAME" --index-document index.html --error-document index.html

# Set bucket policy for public read access (required for CloudFront with OAI)
echo "🔐 Setting bucket policy..."
cat > /tmp/bucket-policy.json << EOF
{
    "Version": "2012-10-17",
    "Statement": [
        {
            "Sid": "PublicReadGetObject",
            "Effect": "Allow",
            "Principal": "*",
            "Action": "s3:GetObject",
            "Resource": "arn:aws:s3:::$BUCKET_NAME/*"
        }
    ]
}
EOF

# Disable block public access first
aws s3api put-public-access-block \
    --bucket "$BUCKET_NAME" \
    --public-access-block-configuration "BlockPublicAcls=false,IgnorePublicAcls=false,BlockPublicPolicy=false,RestrictPublicBuckets=false" 2>/dev/null || true

aws s3api put-bucket-policy --bucket "$BUCKET_NAME" --policy file:///tmp/bucket-policy.json

echo "📤 Uploading files to S3..."
aws s3 sync dist/ "s3://$BUCKET_NAME" --delete \
    --cache-control "public, max-age=31536000" \
    --exclude "index.html" \
    --exclude "*.json"

# Upload index.html with shorter cache
aws s3 cp dist/index.html "s3://$BUCKET_NAME/index.html" \
    --cache-control "public, max-age=0, must-revalidate" \
    --content-type "text/html"

# Upload JSON files with shorter cache
aws s3 sync dist/ "s3://$BUCKET_NAME" \
    --exclude "*" \
    --include "*.json" \
    --cache-control "public, max-age=3600"

echo "☁️ Checking CloudFront distribution..."
DISTRIBUTION_ID=$(aws cloudfront list-distributions --query "DistributionList.Items[?Aliases.Items[?@=='$DOMAIN']].Id | [0]" --output text 2>/dev/null || echo "None")

if [ "$DISTRIBUTION_ID" = "None" ] || [ -z "$DISTRIBUTION_ID" ]; then
    echo "Creating CloudFront distribution..."
    
    # Get ACM certificate ARN (must be in us-east-1 for CloudFront)
    CERT_ARN=$(aws acm list-certificates --region us-east-1 --query "CertificateSummaryList[?DomainName=='*.rajalahti.me' || DomainName=='rajalahti.me'].CertificateArn | [0]" --output text 2>/dev/null || echo "")
    
    if [ -z "$CERT_ARN" ] || [ "$CERT_ARN" = "None" ]; then
        echo "⚠️ No SSL certificate found for rajalahti.me in us-east-1"
        echo "Please create an ACM certificate for *.rajalahti.me in us-east-1 region"
        echo "Then run this script again."
        exit 1
    fi
    
    echo "Using certificate: $CERT_ARN"
    
    cat > /tmp/cloudfront-config.json << EOF
{
    "CallerReference": "englanti-$(date +%s)",
    "Aliases": {
        "Quantity": 1,
        "Items": ["$DOMAIN"]
    },
    "DefaultRootObject": "index.html",
    "Origins": {
        "Quantity": 1,
        "Items": [
            {
                "Id": "S3-$BUCKET_NAME",
                "DomainName": "$BUCKET_NAME.s3.$REGION.amazonaws.com",
                "S3OriginConfig": {
                    "OriginAccessIdentity": ""
                }
            }
        ]
    },
    "DefaultCacheBehavior": {
        "TargetOriginId": "S3-$BUCKET_NAME",
        "ViewerProtocolPolicy": "redirect-to-https",
        "AllowedMethods": {
            "Quantity": 2,
            "Items": ["GET", "HEAD"],
            "CachedMethods": {
                "Quantity": 2,
                "Items": ["GET", "HEAD"]
            }
        },
        "ForwardedValues": {
            "QueryString": false,
            "Cookies": { "Forward": "none" }
        },
        "MinTTL": 0,
        "DefaultTTL": 86400,
        "MaxTTL": 31536000,
        "Compress": true
    },
    "CustomErrorResponses": {
        "Quantity": 1,
        "Items": [
            {
                "ErrorCode": 404,
                "ResponsePagePath": "/index.html",
                "ResponseCode": "200",
                "ErrorCachingMinTTL": 0
            }
        ]
    },
    "Comment": "Ainon Enkun Sanat",
    "Enabled": true,
    "ViewerCertificate": {
        "ACMCertificateArn": "$CERT_ARN",
        "SSLSupportMethod": "sni-only",
        "MinimumProtocolVersion": "TLSv1.2_2021"
    },
    "HttpVersion": "http2",
    "IsIPV6Enabled": true
}
EOF

    RESULT=$(aws cloudfront create-distribution --distribution-config file:///tmp/cloudfront-config.json)
    DISTRIBUTION_ID=$(echo "$RESULT" | jq -r '.Distribution.Id')
    CLOUDFRONT_DOMAIN=$(echo "$RESULT" | jq -r '.Distribution.DomainName')
    
    echo "Created CloudFront distribution: $DISTRIBUTION_ID"
    echo "CloudFront domain: $CLOUDFRONT_DOMAIN"
else
    echo "CloudFront distribution already exists: $DISTRIBUTION_ID"
    CLOUDFRONT_DOMAIN=$(aws cloudfront get-distribution --id "$DISTRIBUTION_ID" --query "Distribution.DomainName" --output text)
fi

echo "🔄 Invalidating CloudFront cache..."
aws cloudfront create-invalidation --distribution-id "$DISTRIBUTION_ID" --paths "/*" > /dev/null

echo "🌍 Configuring Route 53..."
HOSTED_ZONE_ID=$(aws route53 list-hosted-zones --query "HostedZones[?Name=='rajalahti.me.'].Id | [0]" --output text | sed 's|/hostedzone/||')

if [ -z "$HOSTED_ZONE_ID" ] || [ "$HOSTED_ZONE_ID" = "None" ]; then
    echo "⚠️ No hosted zone found for rajalahti.me"
    echo "Please create the hosted zone first or update DNS manually"
else
    echo "Found hosted zone: $HOSTED_ZONE_ID"
    
    cat > /tmp/route53-change.json << EOF
{
    "Changes": [
        {
            "Action": "UPSERT",
            "ResourceRecordSet": {
                "Name": "$DOMAIN",
                "Type": "A",
                "AliasTarget": {
                    "HostedZoneId": "Z2FDTNDATAQYW2",
                    "DNSName": "$CLOUDFRONT_DOMAIN",
                    "EvaluateTargetHealth": false
                }
            }
        }
    ]
}
EOF

    aws route53 change-resource-record-sets --hosted-zone-id "$HOSTED_ZONE_ID" --change-batch file:///tmp/route53-change.json
    echo "DNS record created/updated for $DOMAIN"
fi

echo ""
echo "✅ Deployment complete!"
echo ""
echo "🌐 Site URL: https://$DOMAIN"
echo "☁️ CloudFront: https://$CLOUDFRONT_DOMAIN"
echo ""
echo "Note: It may take a few minutes for DNS and CloudFront to propagate."
