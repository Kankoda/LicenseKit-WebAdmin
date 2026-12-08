import { Link } from 'react-router-dom'
import ProductAvatar from '../components/ProductAvatar'
import StatusBadge from '../components/StatusBadge'
import { formatCurrency, formatNumber, products } from '../data/products'

export default function Products() {
  return (
    <>
      <div className="page-header">
        <div>
          <h1>Products</h1>
          <p className="muted">All products you sell licenses for.</p>
        </div>
        <button className="button primary">New product</button>
      </div>

      <div className="product-grid">
        {products.map((p) => (
          <Link key={p.id} to={`/products/${p.id}`} className="card product-card">
            <div className="product-card-head">
              <ProductAvatar product={p} size={40} />
              <StatusBadge status={p.status} />
            </div>
            <h3>{p.name}</h3>
            <p className="muted small">{p.description}</p>
            <div className="product-card-stats">
              <div>
                <div className="muted small">MRR</div>
                <div className="strong">{formatCurrency(p.mrr)}</div>
              </div>
              <div>
                <div className="muted small">Customers</div>
                <div className="strong">{formatNumber(p.customers)}</div>
              </div>
              <div>
                <div className="muted small">Licenses</div>
                <div className="strong">{formatNumber(p.activeLicenses)}</div>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </>
  )
}
