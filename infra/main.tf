locals {
  name = "maths-test"
  tags = {
    Project     = "maths-test"
    Environment = var.environment
    ManagedBy   = "terraform"
  }
}

module "frontend" {
  source      = "./modules/frontend"
  name        = local.name
  environment = var.environment
  tags        = local.tags
}
