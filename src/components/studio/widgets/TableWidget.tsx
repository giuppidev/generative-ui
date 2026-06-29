'use client'

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Badge } from '@/components/ui/badge'
import { MOCK_PRODUCTS_DATA, MOCK_ORDERS_DATA } from '@/lib/mock-data'
import type { TableSpec } from '@/lib/widget-spec'

type BadgeVariant = 'default' | 'secondary' | 'outline' | 'destructive'

function statusVariant(status: string): BadgeVariant {
  switch (status) {
    case 'active':
    case 'completed':
      return 'default'
    case 'pending':
    case 'low_stock':
      return 'secondary'
    case 'processing':
      return 'outline'
    case 'out_of_stock':
      return 'destructive'
    default:
      return 'default'
  }
}

const DEFAULT_TITLES: Record<TableSpec['config']['dataset'], string> = {
  products: 'Prodotti',
  orders: 'Ordini Recenti',
  performers: 'Top Performers',
}

export function TableWidget({ config }: { config: TableSpec['config'] }) {
  const { dataset, title } = config
  const heading = title ?? DEFAULT_TITLES[dataset]

  return (
    <Card>
      <CardHeader>
        <CardTitle>{heading}</CardTitle>
        <CardDescription>Dati dimostrativi</CardDescription>
      </CardHeader>
      <CardContent>
        <Table>
          {dataset === 'products' && (
            <>
              <TableHeader>
                <TableRow>
                  <TableHead>Prodotto</TableHead>
                  <TableHead>Categoria</TableHead>
                  <TableHead className="text-right">Prezzo</TableHead>
                  <TableHead className="text-right">Stock</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {MOCK_PRODUCTS_DATA.map((product) => (
                  <TableRow key={product.id}>
                    <TableCell className="font-medium">{product.name}</TableCell>
                    <TableCell>{product.category}</TableCell>
                    <TableCell className="text-right">€{product.price.toFixed(2)}</TableCell>
                    <TableCell className="text-right">{product.stock}</TableCell>
                    <TableCell>
                      <Badge variant={statusVariant(product.status)}>{product.status.replace('_', ' ')}</Badge>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </>
          )}

          {dataset === 'orders' && (
            <>
              <TableHeader>
                <TableRow>
                  <TableHead>Ordine</TableHead>
                  <TableHead>Cliente</TableHead>
                  <TableHead className="text-right">Importo</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Data</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {MOCK_ORDERS_DATA.map((order) => (
                  <TableRow key={order.id}>
                    <TableCell className="font-medium">{order.id}</TableCell>
                    <TableCell>{order.customer}</TableCell>
                    <TableCell className="text-right">€{order.amount.toFixed(2)}</TableCell>
                    <TableCell>
                      <Badge variant={statusVariant(order.status)}>{order.status}</Badge>
                    </TableCell>
                    <TableCell className="text-right">{order.date}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </>
          )}

          {dataset === 'performers' && (
            <>
              <TableHeader>
                <TableRow>
                  <TableHead>Prodotto</TableHead>
                  <TableHead>Categoria</TableHead>
                  <TableHead className="text-right">Vendite</TableHead>
                  <TableHead className="text-right">Revenue</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {[...MOCK_PRODUCTS_DATA]
                  .sort((a, b) => b.sales - a.sales)
                  .slice(0, 5)
                  .map((product) => (
                    <TableRow key={product.id}>
                      <TableCell className="font-medium">{product.name}</TableCell>
                      <TableCell>{product.category}</TableCell>
                      <TableCell className="text-right">{product.sales}</TableCell>
                      <TableCell className="text-right">€{(product.sales * product.price).toLocaleString()}</TableCell>
                    </TableRow>
                  ))}
              </TableBody>
            </>
          )}
        </Table>
      </CardContent>
    </Card>
  )
}
