# IaC Examples

This folder contains simple Terraform examples you can run locally for demonstration purposes.

Prerequisites:
- Install Terraform (v1.0+)

Run example:

```bash
cd content/iac
terraform init
terraform apply -auto-approve
```

The examples use `null_resource` for harmless demo provisioning. Replace with cloud providers and modules as needed.
