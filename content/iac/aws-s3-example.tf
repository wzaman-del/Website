terraform {
  required_providers {
    aws = {
      source  = "hashicorp/aws"
      version = "~> 4.0"
    }
  }
}

provider "aws" {
  region = "us-east-1"
}

# Example S3 bucket (for demo; DO NOT run in production without reviewing settings)
resource "aws_s3_bucket" "example_bucket" {
  bucket = "example-portfolio-bucket-12345"
  acl    = "private"
}
