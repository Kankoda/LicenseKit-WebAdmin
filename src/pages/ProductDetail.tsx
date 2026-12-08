import { Link, useParams } from 'react-router-dom'
import BarChart from '../components/BarChart'
import ProductAvatar from '../components/ProductAvatar'
import StatCard from '../components/StatCard'
import StatusBadge from '../components/StatusBadge'
import { findProduct, formatCurrency, formatNumber } from '../data/products'
import Placeholder from './Placeholder'

export default function ProductDetail() {
  const { productId } = useParams()
  const product = findProduct(productId)

  if (!product) return <Placeholder title="Product not found" />

  const rev = product.monthlyRevenue
  const delta = rev[10] > 0 ? ((rev[11] - rev[10]) / rev[10]) * 100 : undefined

  return (
    <>
      <div className="breadcrumbs">
        <Link to="/products">Products</Link> / <span>{product.name}</span>
      </div>

      <div className="page-header">
        <div className="product-title">
          <ProductAvatar product={product} size={48} />
          <div>
            <h1>
              {product.name} <StatusBadge status={product.status} />
            </h1>
            <p className="muted">{product.description} · {product.platform}</p>
          </div>
        </div>
        <div className="button-row">
          <button className="button">Edit</button>
          <button className="button primary">Create license</button>
        </div>
      </div>

      <div className="stats-grid">
        <StatCard label="MRR" value={formatCurrency(product.mrr)} delta={delta} />
        <StatCard label="Customers" value={formatNumber(product.customers)} />
        <StatCard label="Active licenses" value={formatNumber(product.activeLicenses)} />
        <StatCard label="Annual revenue" value={formatCurrency(rev.reduce((a, b) => a + b, 0))} />
      </div>

      <section className="card">
        <div className="card-header">
          <h2>Revenue</h2>
          <span className="muted">Last 12 months</span>
        </div>
        <BarChart values={rev} color={product.color} />
      </section>

      <section className="card">
        <div className="card-header">
          <h2>Licenses</h2>
          <span className="muted">{product.licenses.length} shown</span>
        </div>
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>License key</th>
                <th>Customer</th>
                <th>Tier</th>
                <th>Activations</th>
                <th>Expires</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {product.licenses.map((l) => (
                <tr key={l.key}>
                  <td><code>{l.key}</code></td>
                  <td>
                    <div className="strong">{l.customer}</div>
                    <div className="muted small">{l.email}</div>
                  </td>
                  <td>{l.tier}</td>
                  <td>
                    <div className="usage">
                      <div className="usage-bar">
                        <div style={{ width: `${(l.activations / l.maxActivations) * 100}%`, background: product.color }} />
                      </div>
                      <span className="small">{l.activations}/{l.maxActivations}</span>
                    </div>
                  </td>
                  <td>{l.expires}</td>
                  <td><StatusBadge status={l.status} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </>
  )
}
