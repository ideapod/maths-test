output "cloudfront_url" {
  value = "https://${module.frontend.cloudfront_domain}"
}

output "s3_bucket_name" {
  value = module.frontend.bucket_name
}

output "cloudfront_distribution_id" {
  value = module.frontend.distribution_id
}
