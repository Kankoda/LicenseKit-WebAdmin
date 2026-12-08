import { Link } from 'react-router-dom'

export default function Placeholder({ title }: { title: string }) {
  return (
    <>
      <div className="page-header">
        <h1>{title}</h1>
      </div>
      <div className="card empty">
        <p className="muted">Nothing here yet. This page is a placeholder.</p>
        <Link to="/" className="button">Back to overview</Link>
      </div>
    </>
  )
}
