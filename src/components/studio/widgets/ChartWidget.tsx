'use client'
import { Bar, BarChart, Cell, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis, CartesianGrid } from 'recharts'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { productRevenue } from '@/lib/catalog-state'
import type { Product } from '@/lib/mock-data'
import type { ChartSpec } from '@/lib/widget-spec'

const COLORS = ['#6d5ef6', '#2f9e6b', '#2596d4', '#e08a1e', '#db5b8c', '#9c6ade']
const AXIS = 'hsl(230 10% 46%)'
const GRID = 'hsl(228 18% 90%)'

function chartData(template: ChartSpec['config']['template'], products: Array<Product>) {
  if (template === 'top_products') return [...products].sort((a,b) => b.sales-a.sales).slice(0, 7).map((p) => ({ label: p.name, value: p.sales }))
  if (template === 'status_distribution') return ['active','low_stock','out_of_stock'].map((status) => ({ label: status === 'active' ? 'Attivi' : status === 'low_stock' ? 'Scorte basse' : 'Esauriti', value: products.filter((p) => p.status === status).length })).filter((item) => item.value)
  const grouped = new Map<string, number>()
  products.forEach((p) => grouped.set(p.category, (grouped.get(p.category) ?? 0) + (template === 'revenue_by_category' ? productRevenue(p) : p.sales)))
  return [...grouped].map(([label,value]) => ({ label, value })).sort((a,b) => b.value-a.value)
}

export function ChartWidget({ config, products }: { config: ChartSpec['config']; products: Array<Product> }) {
  const data = chartData(config.template, products)
  const color = config.color ?? '#6d5ef6'
  const euro = config.template === 'revenue_by_category'
  return <Card className="min-w-0"><CardHeader><CardTitle className="text-base">{config.title}</CardTitle><CardDescription>{config.description ?? `${products.length} prodotti nella vista corrente`}</CardDescription></CardHeader><CardContent>
    {data.length === 0 ? <div className="flex h-60 items-center justify-center text-sm text-muted-foreground">Nessun dato da visualizzare</div> : <ResponsiveContainer width="100%" height={250}>{config.template === 'status_distribution' ? <PieChart><Pie data={data} dataKey="value" nameKey="label" innerRadius={52} outerRadius={82} paddingAngle={3}>{data.map((_,i) => <Cell key={i} fill={COLORS[i % COLORS.length]} stroke="hsl(0 0% 100%)" strokeWidth={2}/>)}</Pie><Tooltip contentStyle={{background: 'hsl(0 0% 100%)', border: '1px solid hsl(228 18% 89%)', borderRadius: 12, color: 'hsl(230 25% 15%)', fontSize: 12, boxShadow: '0 8px 24px -8px hsl(230 25% 15% / 0.18)'}} formatter={(value) => Number(value).toLocaleString('it-IT')}/></PieChart> : <BarChart data={data} layout="vertical" margin={{ left: 12 }}><CartesianGrid strokeDasharray="3 3" stroke={GRID} horizontal={false}/><XAxis type="number" stroke={AXIS} tick={{fill: AXIS, fontSize: 11}} tickLine={false} axisLine={{stroke: GRID}} tickFormatter={(v) => euro ? `€${Math.round(v/1000)}k` : String(v)}/><YAxis dataKey="label" type="category" width={82} stroke={AXIS} tickLine={false} axisLine={{stroke: GRID}} tick={{fill: AXIS, fontSize: 11}}/><Tooltip cursor={{fill: 'hsl(228 24% 93% / 0.6)'}} contentStyle={{background: 'hsl(0 0% 100%)', border: '1px solid hsl(228 18% 89%)', borderRadius: 12, color: 'hsl(230 25% 15%)', fontSize: 12, boxShadow: '0 8px 24px -8px hsl(230 25% 15% / 0.18)'}} formatter={(value) => euro ? `€${Number(value).toLocaleString('it-IT')}` : Number(value).toLocaleString('it-IT')}/><Bar dataKey="value" fill={color} radius={[0,4,4,0]}/></BarChart>}</ResponsiveContainer>}
  </CardContent></Card>
}
