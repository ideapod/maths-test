#!/usr/bin/env bash
# Build and deploy the React frontend to S3 + CloudFront.
# Run after any frontend changes, or after first-time infrastructure setup.
#
# First-time setup:
#   1. aws s3 mb s3://maths-test-tfstate --region ap-southeast-2
#   2. cd infra && terraform init && terraform apply
#   3. ./scripts/deploy_frontend.sh

set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
REPO_ROOT="$(cd "$SCRIPT_DIR/.." && pwd)"
INFRA_DIR="$REPO_ROOT/infra"
FRONTEND_DIR="$REPO_ROOT/frontend"

AWS_REGION="${AWS_REGION:-ap-southeast-2}"

S3_BUCKET=$(terraform -chdir="$INFRA_DIR" output -raw s3_bucket_name)
CF_DISTRIBUTION=$(terraform -chdir="$INFRA_DIR" output -raw cloudfront_distribution_id)
CF_URL=$(terraform -chdir="$INFRA_DIR" output -raw cloudfront_url)

echo "==> Installing dependencies"
npm install --prefix "$FRONTEND_DIR"

echo "==> Building frontend"
npm run build --prefix "$FRONTEND_DIR"

echo "==> Uploading to S3 ($S3_BUCKET)"
aws s3 sync "$FRONTEND_DIR/dist/" "s3://$S3_BUCKET/" \
  --delete \
  --region "$AWS_REGION"

echo "==> Invalidating CloudFront cache ($CF_DISTRIBUTION)"
aws cloudfront create-invalidation \
  --distribution-id "$CF_DISTRIBUTION" \
  --paths "/*" \
  --query "Invalidation.Id" --output text

echo ""
echo "==> Live at: $CF_URL"
