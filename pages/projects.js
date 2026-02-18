import Link from 'next/link'

const samples = [
  {
    id: 'sample-webapp',
    title: 'Sample Webapp (HTML/CSS)',
    description: 'A tiny static web app demonstrating frontend work (open `projects/sample-webapp/index.html`).',
    run: 'Open the HTML file in a browser.'
  },
  {
    id: 'sample-automation',
    title: 'Sample Automation (Python)',
    description: 'A simple automation script that processes input and prints a report (see `projects/sample-automation/automate.py`).',
    run: 'Run `python automate.py` in the project folder.'
  },
  {
    id: 'sample-iac',
    title: 'Sample IaC (Terraform)',
    description: 'A minimal Terraform example demonstrating resource declaration (see `projects/sample-iac/main.tf`).',
    run: 'Run `terraform init` and `terraform apply -auto-approve` in the project folder.'
  }
]

export default function Projects() {
  return (
    <div className="container">
      <h1>Projects & Code</h1>
      <p>These are sample projects included so you have demonstrable work to show until you add real projects.</p>

      {samples.map(s => (
        <section key={s.id} style={{marginBottom:24}}>
          <h2>{s.title}</h2>
          <p>{s.description}</p>
          <p><strong>Run:</strong> {s.run}</p>
          <p><Link href={`/projects/${s.id}`}>View details & README</Link></p>

          <details>
            <summary>Example files</summary>
            <pre style={{background:'#fff',padding:12,borderRadius:6,overflow:'auto'}}>
{getSamplePreview(s.id)}
            </pre>
          </details>
        </section>
      ))}

      <p><Link href="/">Back</Link></p>
    </div>
  )
}

function getSamplePreview(id){
  switch(id){
    case 'sample-webapp':
      return `index.html\n\n<!doctype html>\n<html>\n  <head>\n    <meta charset=\"utf-8\"/>\n    <title>Sample Webapp</title>\n    <link rel=\"stylesheet\" href=\"styles.css\">\n  </head>\n  <body>\n    <header><h1>Sample Webapp</h1></header>\n    <main>\n      <p>This is a tiny static site example.</p>\n      <button onclick=\"alert('Hello from sample webapp')\">Click me</button>\n    </main>\n  </body>\n</html>`
    case 'sample-automation':
      return `automate.py\n\n#!/usr/bin/env python3\nimport csv\n\nprint('Sample automation: summarize users')\nusers = [{'name':'alice','last_login':'2025-12-01'},{'name':'bob','last_login':'2024-08-20'}]\nfor u in users:\n    print(f"- {u['name']}: last login {u['last_login']}")\n`
    case 'sample-iac':
      return `main.tf\n\nterraform {\n  required_providers {\n    null = { source = \"hashicorp/null\" }\n  }\n}\n\nresource \"null_resource\" \"example\" {\n  provisioner \"local-exec\" {\n    command = \"echo Hello from sample IaC\"\n  }\n}\n`
    default:
      return ''
  }
}
