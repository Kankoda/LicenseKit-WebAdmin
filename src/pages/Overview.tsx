import { Link } from 'react-router-dom'
import BarChart from '../components/BarChart'
import ProductAvatar from '../components/ProductAvatar'
import StatCard from '../components/StatCard'
import StatusBadge from '../components/StatusBadge'
import { formatCurrency, formatNumber, products } from '../data/products'

export default function Overview() {
  const totalMrr = products.reduce((sum, p) => sum + p.mrr, 0)
  const totalCustomers = products.reduce((sum, p) => sum + p.customers, 0)
  const totalLicenses = products.reduce((sum, p) => sum + p.activeLicenses, 0)
  const revenue = products[0].monthlyRevenue.map((_, i) => products.reduce((sum, p) => sum + p.monthlyRevenue[i], 0))
  const delta = ((revenue[11] - revenue[10]) / revenue[10]) * 100
  const recent = products
    .flatMap((p) => p.licenses.map((license) => ({ ...license, product: p })))
    .slice(0, 6)

  return (
    <>
      <div className="page-header">
        <div>
          <h1>Overview</h1>
          <p className="muted">Welcome back! Here's how your products are doing.</p>
        </div>
        <button className="button primary">Create license</button>
      </div>

      <div className="stats-grid">
        <StatCard label="Monthly recurring revenue" value={formatCurrency(totalMrr)} delta={delta} />
        <StatCard label="Customers" value={formatNumber(totalCustomers)} delta={4.2} />
        <StatCard label="Active licenses" value={formatNumber(totalLicenses)} delta={6.8} />
        <StatCard label="Products" value={String(products.length)} />
      </div>

      <div className="grid-2">
        <section className="card">
          <div className="card-header">
            <h2>Revenue</h2>
            <span className="muted">Last 12 months</span>
          </div>
          <BarChart values={revenue} />
        </section>

        <section className="card">
          <div className="card-header">
            <h2>Products</h2>
            <Link to="/products" className="link">View all</Link>
          </div>
          <ul className="product-list">
            {products.map((p) => (
              <li key={p.id}>
                <Link to={`/products/${p.id}`} className="product-row">
                  <ProductAvatar product={p} />
                  <div className="product-row-text">
                    <div className="strong">{p.name}</div>
                    <div className="muted small">{p.platform}</div>
                  </div>
                  <div className="product-row-mrr">{formatCurrency(p.mrr)}</div>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </div>

      <section className="card">
        <div className="card-header">
          <h2>Recent licenses</h2>
        </div>
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Customer</th>
                <th>Product</th>
                <th>Tier</th>
                <th>Expires</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {recent.map((l) => (
                <tr key={l.key}>
                  <td>
                    <div className="strong">{l.customer}</div>
                    <div className="muted small">{l.email}</div>
                  </td>
                  <td>
                    <Link to={`/products/${l.product.id}`} className="inline-product">
                      <ProductAvatar product={l.product} size={20} /> {l.product.name}
                    </Link>
                  </td>
                  <td>{l.tier}</td>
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
