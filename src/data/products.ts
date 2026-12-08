export type ProductStatus = 'active' | 'trial' | 'paused'

export type License = {
  key: string
  customer: string
  email: string
  tier: 'Basic' | 'Pro' | 'Enterprise'
  activations: number
  maxActivations: number
  expires: string
  status: 'valid' | 'expired' | 'revoked'
}

export type Product = {
  id: string
  name: string
  description: string
  platform: string
  color: string
  status: ProductStatus
  mrr: number
  customers: number
  activeLicenses: number
  monthlyRevenue: number[]
  licenses: License[]
}

export const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

export const products: Product[] = [
  {
    id: 'notesmith',
    name: 'Notesmith',
    description: 'Markdown note-taking app for iOS and macOS.',
    platform: 'iOS · macOS',
    color: '#6366f1',
    status: 'active',
    mrr: 12480,
    customers: 842,
    activeLicenses: 1210,
    monthlyRevenue: [7200, 7900, 8300, 8100, 9000, 9600, 10100, 10500, 11200, 11600, 12100, 12480],
    licenses: [
      { key: 'NSM-4F2A-91BC-77DE', customer: 'Acme Corp', email: 'it@acme.example', tier: 'Enterprise', activations: 48, maxActivations: 50, expires: '2027-06-30', status: 'valid' },
      { key: 'NSM-1C88-A0E3-5B19', customer: 'Jane Cooper', email: 'jane@example.com', tier: 'Pro', activations: 2, maxActivations: 3, expires: '2027-01-14', status: 'valid' },
      { key: 'NSM-77AB-3D41-C0F2', customer: 'Globex', email: 'admin@globex.example', tier: 'Pro', activations: 5, maxActivations: 5, expires: '2026-11-02', status: 'expired' },
      { key: 'NSM-9E01-BB2C-4A6D', customer: 'Wade Warren', email: 'wade@example.com', tier: 'Basic', activations: 1, maxActivations: 1, expires: '2027-03-21', status: 'valid' },
    ],
  },
  {
    id: 'pixelpad',
    name: 'PixelPad',
    description: 'Lightweight image editor SDK for mobile apps.',
    platform: 'SDK · Swift',
    color: '#ec4899',
    status: 'active',
    mrr: 8920,
    customers: 214,
    activeLicenses: 388,
    monthlyRevenue: [5100, 5300, 5800, 6000, 6400, 6900, 7100, 7400, 7900, 8300, 8600, 8920],
    licenses: [
      { key: 'PXP-2B19-C3D4-E5F6', customer: 'Initech', email: 'dev@initech.example', tier: 'Enterprise', activations: 12, maxActivations: 20, expires: '2027-09-01', status: 'valid' },
      { key: 'PXP-8A7B-6C5D-4E3F', customer: 'Esther Howard', email: 'esther@example.com', tier: 'Pro', activations: 1, maxActivations: 2, expires: '2027-02-10', status: 'valid' },
      { key: 'PXP-0F1E-2D3C-4B5A', customer: 'Umbrella Labs', email: 'ops@umbrella.example', tier: 'Pro', activations: 0, maxActivations: 5, expires: '2026-12-31', status: 'revoked' },
    ],
  },
  {
    id: 'syncly',
    name: 'Syncly',
    description: 'Cloud sync framework with offline-first storage.',
    platform: 'SDK · Kotlin',
    color: '#10b981',
    status: 'trial',
    mrr: 1340,
    customers: 57,
    activeLicenses: 74,
    monthlyRevenue: [0, 0, 0, 0, 0, 120, 280, 460, 700, 910, 1150, 1340],
    licenses: [
      { key: 'SYN-3C3C-7A7A-1E1E', customer: 'Stark Industries', email: 'cto@stark.example', tier: 'Enterprise', activations: 3, maxActivations: 10, expires: '2027-04-15', status: 'valid' },
      { key: 'SYN-5D5D-9B9B-2F2F', customer: 'Cody Fisher', email: 'cody@example.com', tier: 'Basic', activations: 1, maxActivations: 1, expires: '2027-01-01', status: 'valid' },
    ],
  },
  {
    id: 'typecraft',
    name: 'Typecraft',
    description: 'Custom keyboard toolkit for iOS apps.',
    platform: 'SDK · Swift',
    color: '#f59e0b',
    status: 'active',
    mrr: 6150,
    customers: 133,
    activeLicenses: 201,
    monthlyRevenue: [4800, 4900, 5000, 5100, 5050, 5300, 5500, 5600, 5750, 5900, 6000, 6150],
    licenses: [
      { key: 'TYC-A1A1-B2B2-C3C3', customer: 'Hooli', email: 'mobile@hooli.example', tier: 'Enterprise', activations: 7, maxActivations: 10, expires: '2027-08-20', status: 'valid' },
      { key: 'TYC-D4D4-E5E5-F6F6', customer: 'Kristin Watson', email: 'kristin@example.com', tier: 'Pro', activations: 2, maxActivations: 2, expires: '2027-05-05', status: 'valid' },
      { key: 'TYC-0707-0808-0909', customer: 'Soylent', email: 'eng@soylent.example', tier: 'Basic', activations: 1, maxActivations: 1, expires: '2026-10-10', status: 'expired' },
    ],
  },
  {
    id: 'ledgerly',
    name: 'Ledgerly',
    description: 'Invoicing and bookkeeping app for freelancers.',
    platform: 'Web',
    color: '#64748b',
    status: 'paused',
    mrr: 0,
    customers: 19,
    activeLicenses: 0,
    monthlyRevenue: [900, 850, 780, 640, 520, 400, 260, 120, 0, 0, 0, 0],
    licenses: [
      { key: 'LDG-1111-2222-3333', customer: 'Brooklyn Simmons', email: 'brooklyn@example.com', tier: 'Basic', activations: 0, maxActivations: 1, expires: '2026-08-01', status: 'expired' },
    ],
  },
]

export const findProduct = (id: string | undefined) => products.find((p) => p.id === id)

export const formatCurrency = (value: number) =>
  new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(value)

export const formatNumber = (value: number) => new Intl.NumberFormat('en-US').format(value)
