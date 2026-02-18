variable "message" {
  type    = string
  default = "Hello from Terraform module example"
}

resource "null_resource" "module_example" {
  provisioner "local-exec" {
    command = "echo ${var.message}"
  }
}
