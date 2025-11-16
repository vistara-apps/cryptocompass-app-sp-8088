import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Area, AreaChart } from 'recharts';

interface ForecastChartProps {
  data: any[];
  asset: 'ETH' | 'BTC';
}

export default function ForecastChart({ data, asset }: ForecastChartProps) {
  return (
    <ResponsiveContainer width="100%" height={300}>
      <AreaChart data={data}>
        <defs>
          <linearGradient id="colorActual" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="hsl(142, 76%, 45%)" stopOpacity={0.3}/>
            <stop offset="95%" stopColor="hsl(142, 76%, 45%)" stopOpacity={0}/>
          </linearGradient>
          <linearGradient id="colorPredicted" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="hsl(217, 91%, 60%)" stopOpacity={0.3}/>
            <stop offset="95%" stopColor="hsl(217, 91%, 60%)" stopOpacity={0}/>
          </linearGradient>
        </defs>
        <CartesianGrid strokeDasharray="3 3" stroke="hsl(240, 6%, 20%)" />
        <XAxis 
          dataKey="date" 
          stroke="hsl(240, 5%, 64%)"
          tick={{ fontSize: 12 }}
          tickFormatter={(value) => new Date(value).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
        />
        <YAxis 
          stroke="hsl(240, 5%, 64%)"
          tick={{ fontSize: 12 }}
          tickFormatter={(value) => `$${(value / 1000).toFixed(1)}k`}
        />
        <Tooltip 
          contentStyle={{ 
            backgroundColor: 'hsl(240, 8%, 12%)', 
            border: '1px solid hsl(240, 6%, 20%)',
            borderRadius: '8px',
            color: 'hsl(0, 0%, 98%)'
          }}
          formatter={(value: any) => [`$${value.toLocaleString()}`, '']}
          labelFormatter={(label) => new Date(label).toLocaleDateString()}
        />
        <Area 
          type="monotone" 
          dataKey="actual" 
          stroke="hsl(142, 76%, 45%)" 
          fill="url(#colorActual)"
          strokeWidth={2}
          name="Actual Price"
        />
        <Line 
          type="monotone" 
          dataKey="predicted" 
          stroke="hsl(217, 91%, 60%)" 
          strokeWidth={2}
          strokeDasharray="5 5"
          dot={false}
          name="Predicted"
        />
        <Line 
          type="monotone" 
          dataKey="upperBound" 
          stroke="hsl(240, 5%, 64%)" 
          strokeWidth={1}
          strokeDasharray="2 2"
          dot={false}
          name="Upper Bound"
        />
        <Line 
          type="monotone" 
          dataKey="lowerBound" 
          stroke="hsl(240, 5%, 64%)" 
          strokeWidth={1}
          strokeDasharray="2 2"
          dot={false}
          name="Lower Bound"
        />
      </AreaChart>
    </ResponsiveContainer>
  );
}