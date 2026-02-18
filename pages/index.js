import Head from 'next/head'
import Link from 'next/link'

export default function Home() {
  return (
    <div className="container">
      <Head>
        <title>Portfolio</title>
      </Head>

      <main>
        <h1>Portfolio</h1>
        <p>Welcome — examples of my work, IaC, UAR templates, and compliance mappings.</p>

        <nav>
          <ul>
            <li><Link href="/projects">Projects & Code</Link></li>
            <li><Link href="/iac">IaC Examples</Link></li>
            <li><Link href="/uar">UAR (User Access Review)</Link></li>
            <li><Link href="/compliance">Compliance Mapping</Link></li>
          </ul>
        </nav>
      </main>

      <footer>
        <p>Generated scaffold — edit content in the `content/` folder.</p>
      </footer>
    </div>
  )
}
