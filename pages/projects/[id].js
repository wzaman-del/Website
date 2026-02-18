import fs from 'fs'
import path from 'path'
import Link from 'next/link'
import ReactMarkdown from 'react-markdown'

export default function ProjectPage({ id, readme, files }) {
  return (
    <div className="container">
      <h1>Project: {id}</h1>
      <p><Link href="/projects">Back to projects</Link></p>

      <section style={{marginTop:16}}>
        <h2>README</h2>
        {readme ? (
          <article style={{background:'#fff',padding:16,borderRadius:6}}>
            <ReactMarkdown>{readme}</ReactMarkdown>
          </article>
        ) : (
          <p>No README.md found for this project.</p>
        )}
      </section>

      <section style={{marginTop:24}}>
        <h3>Files</h3>
        <ul>
          {files.map(f => (
            <li key={f}>{f}</li>
          ))}
        </ul>
      </section>
    </div>
  )
}

export async function getStaticPaths(){
  const projectsDir = path.join(process.cwd(), 'projects')
  let dirs = []
  try{
    dirs = fs.readdirSync(projectsDir).filter(name => fs.statSync(path.join(projectsDir,name)).isDirectory())
  }catch(e){
    dirs = []
  }

  const paths = dirs.map(d => ({ params: { id: d } }))
  return { paths, fallback: false }
}

export async function getStaticProps({ params }){
  const id = params.id
  const projectPath = path.join(process.cwd(), 'projects', id)
  let readme = null
  let files = []
  try{
    const readmePath = path.join(projectPath, 'README.md')
    if (fs.existsSync(readmePath)){
      readme = fs.readFileSync(readmePath, 'utf8')
    }
    files = fs.readdirSync(projectPath)
  }catch(e){
    // ignore
  }

  return { props: { id, readme, files } }
}
