import Link from 'next/link'

export default function Compliance() {
  return (
    <div className="container">
      <h1>Compliance Mapping</h1>
      <p>This project uses FedRAMP 2.0 as a baseline; see <strong>content/compliance/mapping.md</strong> for an initial mapping to NIST and CIS.</p>

      <p><Link href="/">Back</Link></p>
    </div>
  )
}
