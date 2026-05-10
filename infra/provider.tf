terraform {
  required_version = ">= 1.7"

  required_providers {
    aws = {
      source  = "hashicorp/aws"
      version = "~> 5.0"
    }
  }

  # Create this bucket manually before first `terraform init`:
  #   aws s3 mb s3://maths-test-tfstate --region ap-southeast-2
  backend "s3" {
    bucket = "maths-test-tfstate"
    key    = "prod/terraform.tfstate"
    region = "ap-southeast-2"
  }
}

provider "aws" {
  region = var.aws_region
}
