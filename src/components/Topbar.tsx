import Icon from './Icon'

export default function Topbar({ onMenuClick }: { onMenuClick: () => void }) {
  return (
    <header className="topbar">
      <button className="icon-button menu-button" onClick={onMenuClick} aria-label="Toggle menu">
        <Icon name="menu" />
      </button>
      <div className="search">
        <Icon name="search" />
        <input placeholder="Search products, licenses, customers…" />
      </div>
      <div className="topbar-actions">
        <button className="icon-button" aria-label="Notifications">
          <Icon name="bell" />
          <span className="badge" />
        </button>
        <div className="avatar small">DS</div>
      </div>
    </header>
  )
}
