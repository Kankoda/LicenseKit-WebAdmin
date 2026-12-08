import type { Product } from '../data/products'

export default function ProductAvatar({ product, size = 32 }: { product: Product; size?: number }) {
  return (
    <span
      className="product-avatar"
      style={{ background: product.color, width: size, height: size, fontSize: size * 0.45 }}
    >
      {product.name[0]}
    </span>
  )
}
