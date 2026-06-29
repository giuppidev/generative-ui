// Dati mock dello showcase. Restano costanti: la "generatività" sta in quali
// componenti l'AI sceglie di renderizzare, non nei numeri.

export interface SalesPoint {
  month: string
  value: number
  revenue: number
}

export const MOCK_SALES_DATA: Array<SalesPoint> = [
  { month: 'Gen', value: 4200, revenue: 12400 },
  { month: 'Feb', value: 3800, revenue: 11200 },
  { month: 'Mar', value: 5100, revenue: 15300 },
  { month: 'Apr', value: 4600, revenue: 13800 },
  { month: 'Mag', value: 6200, revenue: 18600 },
  { month: 'Giu', value: 7800, revenue: 23400 },
  { month: 'Lug', value: 6900, revenue: 20700 },
  { month: 'Ago', value: 5500, revenue: 16500 },
  { month: 'Set', value: 7200, revenue: 21600 },
  { month: 'Ott', value: 8100, revenue: 24300 },
  { month: 'Nov', value: 9200, revenue: 27600 },
  { month: 'Dic', value: 10500, revenue: 31500 },
]

export interface Product {
  id: string
  name: string
  category: string
  price: number
  stock: number
  status: string
  sales: number
}

export const MOCK_PRODUCTS_DATA: Array<Product> = [
  { id: '1', name: 'Laptop Pro 15"', category: 'Electronics', price: 1299, stock: 45, status: 'active', sales: 234 },
  { id: '2', name: 'Wireless Mouse', category: 'Accessories', price: 29, stock: 150, status: 'active', sales: 892 },
  { id: '3', name: 'USB-C Cable', category: 'Accessories', price: 15, stock: 320, status: 'active', sales: 1456 },
  { id: '4', name: 'Monitor 27"', category: 'Electronics', price: 399, stock: 28, status: 'active', sales: 156 },
  { id: '5', name: 'Keyboard Mechanical', category: 'Accessories', price: 89, stock: 0, status: 'out_of_stock', sales: 445 },
  { id: '6', name: 'Webcam HD', category: 'Electronics', price: 79, stock: 67, status: 'active', sales: 234 },
  { id: '7', name: 'Headphones Pro', category: 'Audio', price: 199, stock: 89, status: 'active', sales: 678 },
  { id: '8', name: 'Standing Desk', category: 'Furniture', price: 499, stock: 12, status: 'low_stock', sales: 89 },
  { id: '9', name: 'Tablet Air 11"', category: 'Electronics', price: 649, stock: 38, status: 'active', sales: 312 },
  { id: '10', name: 'Dock USB-C Pro', category: 'Accessories', price: 119, stock: 54, status: 'active', sales: 521 },
  { id: '11', name: 'Speaker Bluetooth', category: 'Audio', price: 129, stock: 76, status: 'active', sales: 387 },
  { id: '12', name: 'Microfono Studio', category: 'Audio', price: 239, stock: 9, status: 'low_stock', sales: 143 },
  { id: '13', name: 'Sedia Ergonomica', category: 'Furniture', price: 579, stock: 18, status: 'active', sales: 118 },
  { id: '14', name: 'Lampada Monitor', category: 'Furniture', price: 69, stock: 84, status: 'active', sales: 296 },
  { id: '15', name: 'SSD Esterno 2TB', category: 'Storage', price: 189, stock: 42, status: 'active', sales: 408 },
  { id: '16', name: 'Hub Thunderbolt', category: 'Accessories', price: 249, stock: 7, status: 'low_stock', sales: 167 },
  { id: '17', name: 'Monitor 34" UltraWide', category: 'Electronics', price: 749, stock: 0, status: 'out_of_stock', sales: 94 },
  { id: '18', name: 'Mouse Pad XL', category: 'Accessories', price: 35, stock: 210, status: 'active', sales: 763 },
  { id: '19', name: 'Cuffie Wireless', category: 'Audio', price: 159, stock: 63, status: 'active', sales: 542 },
  { id: '20', name: 'NAS 4-Bay', category: 'Storage', price: 499, stock: 11, status: 'low_stock', sales: 72 },
  { id: '21', name: 'Hard Disk 4TB', category: 'Storage', price: 109, stock: 95, status: 'active', sales: 331 },
  { id: '22', name: 'Caricatore GaN 100W', category: 'Accessories', price: 79, stock: 126, status: 'active', sales: 689 },
  { id: '23', name: 'Laptop Sleeve 15"', category: 'Accessories', price: 45, stock: 0, status: 'out_of_stock', sales: 474 },
  { id: '24', name: 'Braccio Monitor', category: 'Furniture', price: 139, stock: 31, status: 'active', sales: 226 },
  { id: '25', name: 'Webcam 4K', category: 'Electronics', price: 169, stock: 22, status: 'active', sales: 281 },
  { id: '26', name: 'Tastierino Numerico', category: 'Accessories', price: 49, stock: 58, status: 'active', sales: 354 },
  { id: '27', name: 'Auricolari Sport', category: 'Audio', price: 99, stock: 14, status: 'low_stock', sales: 615 },
  { id: '28', name: 'Supporto Laptop', category: 'Furniture', price: 89, stock: 73, status: 'active', sales: 407 },
]

export interface Order {
  id: string
  customer: string
  amount: number
  status: string
  date: string
}

export const MOCK_ORDERS_DATA: Array<Order> = [
  { id: 'ORD-001', customer: 'Marco Rossi', amount: 1299, status: 'completed', date: '2024-10-08' },
  { id: 'ORD-002', customer: 'Laura Bianchi', amount: 89, status: 'pending', date: '2024-10-09' },
  { id: 'ORD-003', customer: 'Giuseppe Verdi', amount: 199, status: 'completed', date: '2024-10-09' },
  { id: 'ORD-004', customer: 'Anna Ferrari', amount: 499, status: 'processing', date: '2024-10-10' },
  { id: 'ORD-005', customer: 'Paolo Colombo', amount: 29, status: 'completed', date: '2024-10-10' },
]

export interface CardMetric {
  label: string
  value: string
  change: number
  trend: 'up' | 'down' | 'neutral'
}

export const MOCK_METRICS: Record<string, CardMetric> = {
  sales: { label: 'Vendite Totali', value: '€45,231', change: 20.1, trend: 'up' },
  revenue: { label: 'Fatturato', value: '€135,693', change: 15.3, trend: 'up' },
  customers: { label: 'Clienti Attivi', value: '2,350', change: 8.2, trend: 'up' },
  profit: { label: 'Profitto', value: '€28,456', change: -4.3, trend: 'down' },
}

// ── Resolver per i grafici ───────────────────────────────────────────────────

export interface ChartSeries {
  data: Array<{ month: string; value: number }>
  unit: string
}

export function resolveChartSeries(
  dataSource: 'sales' | 'revenue' | 'customers',
): ChartSeries {
  switch (dataSource) {
    case 'revenue':
      return {
        data: MOCK_SALES_DATA.map((d) => ({ month: d.month, value: d.revenue })),
        unit: '€',
      }
    case 'customers':
      return {
        data: MOCK_SALES_DATA.map((d, i) => ({ month: d.month, value: 2000 + i * 130 })),
        unit: '',
      }
    case 'sales':
    default:
      return {
        data: MOCK_SALES_DATA.map((d) => ({ month: d.month, value: d.value })),
        unit: '',
      }
  }
}
