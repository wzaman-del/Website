import Link from 'next/link'

export default function IaC() {
  return (
    <div className="container">
      <h1>Infrastructure as Code (IaC)</h1>
      <p>Sample IaC files are in <strong>content/iac/</strong>. Below is a simple Terraform example file included with this scaffold.</p>

      <pre>
{`# content/iac/terraform-example.tf
resource "null_resource" "example" {
  provisioner "local-exec" {
    command = "echo Hello IaC"
  }
}
`}
      </pre>

      <p><Link href="/">Back</Link></p>
    </div>
  )
}
