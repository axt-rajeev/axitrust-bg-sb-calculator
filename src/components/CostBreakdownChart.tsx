import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, Cell } from 'recharts'
import type { ComparisonResults } from '@/types/calculator'
import { formatCurrency } from '@/lib/calculator'

interface CostBreakdownChartProps {
  results: ComparisonResults
}

export function CostBreakdownChart({ results }: CostBreakdownChartProps) {
  const data = [
    {
      name: 'Direct Costs',
      bg: (results.bg.commission + results.bg.processingFee + results.bg.stampDuty + (results.bg.loanProcessingFee || 0)),
      sb: results.sb.premium + results.sb.processingFee
    },
    ...(results.bg.borrowingInterest ? [{ name: 'Borrowing Interest', bg: results.bg.borrowingInterest, sb: 0 }] : []),
    ...(results.bg.loanProcessingFee ? [{ name: 'Loan Processing', bg: results.bg.loanProcessingFee!, sb: 0 }] : []),
    {
      name: 'GST',
      bg: results.bg.gst,
      sb: results.sb.gst
    },
    {
      name: 'Opportunity Cost',
      bg: results.bg.opportunityCost,
      sb: results.sb.opportunityCost
    }
  ]

  const oppIndex = data.findIndex((d) => d.name === 'Opportunity Cost')

  return (
    <div className="w-full h-80 bg-muted/20 rounded-lg p-4 border">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart 
          data={data} 
          margin={{ top: 10, right: 20, left: 10, bottom: 30 }}
          barGap={8}
          barCategoryGap="20%"
        >
          <defs>
            <linearGradient id="bgGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="hsl(var(--destructive))" stopOpacity={0.9} />
              <stop offset="100%" stopColor="hsl(var(--destructive))" stopOpacity={0.6} />
            </linearGradient>
            <linearGradient id="sbGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="hsl(var(--primary))" stopOpacity={0.9} />
              <stop offset="100%" stopColor="hsl(var(--primary))" stopOpacity={0.6} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" opacity={0.3} />
          <XAxis 
            dataKey="name" 
            tick={{ fill: 'hsl(var(--foreground))', fontSize: 11, fontWeight: 500 }}
            axisLine={{ stroke: 'hsl(var(--border))' }}
            tickLine={{ stroke: 'hsl(var(--border))' }}
            angle={-15}
            textAnchor="end"
            height={70}
          />
          <YAxis 
            tick={{ fill: 'hsl(var(--foreground))', fontSize: 11 }}
            axisLine={{ stroke: 'hsl(var(--border))' }}
            tickLine={{ stroke: 'hsl(var(--border))' }}
            tickFormatter={(value) => {
              if (value >= 100000) return `₹${(value / 100000).toFixed(1)}L`
              if (value >= 1000) return `₹${(value / 1000).toFixed(0)}K`
              return `₹${value}`
            }}
          />
          <Tooltip 
            formatter={(value: number) => formatCurrency(value)}
            contentStyle={{
              backgroundColor: 'hsl(var(--card))',
              border: '2px solid hsl(var(--border))',
              borderRadius: '8px',
              padding: '12px',
              boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'
            }}
            labelStyle={{ fontWeight: 600, marginBottom: '4px' }}
            cursor={{ fill: 'hsl(var(--muted))', opacity: 0.2 }}
          />
          <Legend 
            wrapperStyle={{ paddingTop: '20px' }}
            iconType="square"
            iconSize={12}
          />
          <Bar 
            dataKey="bg" 
            name="Bank Guarantee" 
            fill="url(#bgGradient)" 
            radius={[6, 6, 0, 0]}
            maxBarSize={80}
          >
            {data.map((entry, index) => (
              <Cell 
                key={`bg-${index}`} 
                stroke={index === oppIndex ? 'hsl(var(--destructive))' : 'hsl(var(--destructive) / 0.3)'} 
                strokeWidth={index === oppIndex ? 2 : 1}
              />
            ))}
          </Bar>
          <Bar 
            dataKey="sb" 
            name="Surety Bond" 
            fill="url(#sbGradient)" 
            radius={[6, 6, 0, 0]}
            maxBarSize={80}
          >
            {data.map((entry, index) => (
              <Cell 
                key={`sb-${index}`} 
                stroke={index === oppIndex ? 'hsl(var(--primary))' : 'hsl(var(--primary) / 0.3)'} 
                strokeWidth={index === oppIndex ? 2 : 1}
              />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}