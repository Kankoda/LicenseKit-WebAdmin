import { NavLink } from 'react-router-dom'
import { products } from '../data/products'
import Icon, { type IconName } from './Icon'
import ProductAvatar from './ProductAvatar'

const navItems: { to: string; label: string; icon: IconName }[] = [
  { to: '/', label: 'Overview', icon: 'home' },
  { to: '/products', label: 'All products', icon: 'box' },
  { to: '/customers', label: 'Customers', icon: 'users' },
  { to: '/billing', label: 'Billing', icon: 'card' },
  { to: '/settings', label: 'Settings', icon: 'gear' },
]

export default function Sidebar({ open }: { open: boolean }) {
  return (
    <aside className={`sidebar ${open ? 'open' : ''}`}>
      <div className="brand">
        <div className="brand-logo">LK</div>
        <div>
          <div className="brand-name">LicenseKit</div>
          <div className="brand-sub">Admin</div>
        </div>
      </div>

      <nav className="nav">
        {navItems.map((item) => (
          <NavLink key={item.to} to={item.to} end className="nav-link">
            <Icon name={item.icon} />
            {item.label}
          </NavLink>
        ))}
      </nav>

      <div className="nav-section">
        <div className="nav-section-title">
          <span>Your products</span>
          <span className="count">{products.length}</span>
        </div>
        <nav className="nav">
          {products.map((product) => (
            <NavLink key={product.id} to={`/products/${product.id}`} className="nav-link product-link">
              <ProductAvatar product={product} size={22} />
              <span className="product-link-name">{product.name}</span>
              <span className={`status-dot ${product.status}`} title={product.status} />
            </NavLink>
          ))}
        </nav>
        <button className="nav-add" type="button">
          <Icon name="plus" /> New product
        </button>
      </div>

      <div className="sidebar-footer">
        <div className="avatar">DS</div>
        <div className="user">
          <div className="user-name">Demo User</div>
          <div className="user-plan">Growth plan</div>
        </div>
      </div>
    </aside>
  )
}
