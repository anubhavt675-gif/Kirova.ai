// KIROVA.AI — Chart Components (built on Recharts)

import {
  ResponsiveContainer,
  LineChart, Line,
  AreaChart, Area,
  BarChart, Bar,
  PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend,
  ReferenceLine,
} from 'recharts';
import { formatDate, formatCurrency, formatNumber } from '../../utils';

// ─── Shared Styles ────────────────────────────────────────────────────────────
const CHART_COLORS = {
  brand: '#7EC845',
  brandDark: '#5FAA2E',
  brandLight: '#A8DC6C',
  warning: '#F59E0B',
  danger: '#EF4444',
  info: '#3B82F6',
  purple: '#8B5CF6',
  teal: '#14B8A6',
};

const PALETTE = [
  CHART_COLORS.brand,
  CHART_COLORS.info,
  CHART_COLORS.warning,
  CHART_COLORS.purple,
  CHART_COLORS.teal,
  CHART_COLORS.danger,
];

const TOOLTIP_STYLE = {
  backgroundColor: '#1B1E27',
  border: '1px solid #2E3245',
  borderRadius: 10,
  boxShadow: '0 8px 24px rgba(0,0,0,0.5)',
  fontSize: 12,
  color: '#E8EAF2',
};

function CustomTooltip({ active, payload, label, formatValue }) {
  if (!active || !payload?.length) return null;
  return (
    <div style={TOOLTIP_STYLE}>
      <div style={{ padding: '8px 12px 4px', borderBottom: '1px solid #252836', color: '#9096B0', fontSize: 11 }}>
        {label}
      </div>
      <div style={{ padding: '8px 12px' }}>
        {payload.map((entry, i) => (
          <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
            <span style={{ width: 8, height: 8, borderRadius: '50%', background: entry.color, flexShrink: 0 }} />
            <span style={{ color: '#9096B0', textTransform: 'capitalize', minWidth: 60 }}>{entry.name}</span>
            <span style={{ color: '#E8EAF2', fontFamily: 'DM Mono, monospace', fontWeight: 500 }}>
              {formatValue ? formatValue(entry.value, entry.name) : entry.value?.toLocaleString('en-IN')}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

const axisStyle = { fontSize: 11, fill: '#575D78' };
const gridStyle = { stroke: '#252836', strokeDasharray: '3 3' };

// ─── Revenue Area Chart ───────────────────────────────────────────────────────
export function RevenueAreaChart({ data, height = 280 }) {
  return (
    <ResponsiveContainer width="100%" height={height}>
      <AreaChart data={data} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
        <defs>
          <linearGradient id="revenueGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%"  stopColor="#7EC845" stopOpacity={0.3} />
            <stop offset="95%" stopColor="#7EC845" stopOpacity={0}   />
          </linearGradient>
          <linearGradient id="ordersGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%"  stopColor="#3B82F6" stopOpacity={0.2} />
            <stop offset="95%" stopColor="#3B82F6" stopOpacity={0}   />
          </linearGradient>
        </defs>
        <CartesianGrid {...gridStyle} />
        <XAxis
          dataKey="date"
          tickFormatter={d => formatDate(d, 'short')}
          tick={axisStyle}
          axisLine={false}
          tickLine={false}
          interval="preserveStartEnd"
        />
        <YAxis
          tickFormatter={v => `₹${formatNumber(v)}`}
          tick={axisStyle}
          axisLine={false}
          tickLine={false}
          width={56}
        />
        <Tooltip
          content={<CustomTooltip formatValue={(v, name) => name === 'revenue' ? formatCurrency(v, { compact: true }) : v.toLocaleString('en-IN')} />}
        />
        <Area type="monotone" dataKey="revenue" name="revenue" stroke="#7EC845" strokeWidth={2} fill="url(#revenueGrad)" dot={false} activeDot={{ r: 4, strokeWidth: 0 }} />
      </AreaChart>
    </ResponsiveContainer>
  );
}

// ─── Multi-Line Chart ─────────────────────────────────────────────────────────
export function MultiLineChart({ data, lines, height = 280 }) {
  return (
    <ResponsiveContainer width="100%" height={height}>
      <LineChart data={data} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
        <CartesianGrid {...gridStyle} />
        <XAxis dataKey="date" tickFormatter={d => formatDate(d, 'short')} tick={axisStyle} axisLine={false} tickLine={false} interval="preserveStartEnd" />
        <YAxis tick={axisStyle} axisLine={false} tickLine={false} width={48} tickFormatter={v => formatNumber(v)} />
        <Tooltip content={<CustomTooltip />} />
        <Legend wrapperStyle={{ fontSize: 11, color: '#9096B0' }} />
        {lines.map((line, i) => (
          <Line
            key={line.key}
            type="monotone"
            dataKey={line.key}
            name={line.name || line.key}
            stroke={line.color || PALETTE[i % PALETTE.length]}
            strokeWidth={2}
            dot={false}
            activeDot={{ r: 4, strokeWidth: 0 }}
          />
        ))}
      </LineChart>
    </ResponsiveContainer>
  );
}

// ─── Bar Chart ────────────────────────────────────────────────────────────────
export function RevenueBarChart({ data, dataKey = 'revenue', nameKey = 'category', height = 280, formatValue }) {
  return (
    <ResponsiveContainer width="100%" height={height}>
      <BarChart data={data} margin={{ top: 8, right: 8, left: 0, bottom: 0 }} barCategoryGap="30%">
        <CartesianGrid {...gridStyle} vertical={false} />
        <XAxis dataKey={nameKey} tick={axisStyle} axisLine={false} tickLine={false} />
        <YAxis tick={axisStyle} axisLine={false} tickLine={false} width={56} tickFormatter={v => `₹${formatNumber(v)}`} />
        <Tooltip content={<CustomTooltip formatValue={formatValue || ((v) => formatCurrency(v, { compact: true }))} />} />
        <Bar dataKey={dataKey} radius={[4, 4, 0, 0]}>
          {data.map((_, i) => (
            <Cell key={i} fill={`rgba(126,200,69,${0.9 - i * 0.1})` } />
          ))}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );
}

// ─── Donut Chart ──────────────────────────────────────────────────────────────
export function DonutChart({ data, dataKey = 'count', nameKey = 'segment', height = 220 }) {
  return (
    <ResponsiveContainer width="100%" height={height}>
      <PieChart>
        <Pie
          data={data}
          dataKey={dataKey}
          nameKey={nameKey}
          innerRadius="62%"
          outerRadius="85%"
          paddingAngle={3}
          startAngle={90}
          endAngle={-270}
        >
          {data.map((entry, i) => (
            <Cell key={i} fill={entry.color || PALETTE[i % PALETTE.length]} strokeWidth={0} />
          ))}
        </Pie>
        <Tooltip
          content={({ active, payload }) => {
            if (!active || !payload?.length) return null;
            const d = payload[0];
            return (
              <div style={TOOLTIP_STYLE}>
                <div style={{ padding: '8px 12px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <span style={{ width: 8, height: 8, borderRadius: '50%', background: d.payload.color, flexShrink: 0 }} />
                    <span style={{ color: '#E8EAF2', fontWeight: 500 }}>{d.name}</span>
                  </div>
                  <div style={{ color: '#9096B0', fontSize: 11, marginTop: 4 }}>
                    {d.value?.toLocaleString('en-IN')} · {d.payload.percentage?.toFixed(1)}%
                  </div>
                </div>
              </div>
            );
          }}
        />
      </PieChart>
    </ResponsiveContainer>
  );
}

// ─── Forecast Chart ───────────────────────────────────────────────────────────
export function ForecastChart({ data, valueKey = 'actual', forecastKey = 'forecast', height = 300 }) {
  return (
    <ResponsiveContainer width="100%" height={height}>
      <AreaChart data={data} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
        <defs>
          <linearGradient id="forecastBandGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%"  stopColor="#7EC845" stopOpacity={0.15} />
            <stop offset="95%" stopColor="#7EC845" stopOpacity={0}   />
          </linearGradient>
          <linearGradient id="actualGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%"  stopColor="#7EC845" stopOpacity={0.25} />
            <stop offset="95%" stopColor="#7EC845" stopOpacity={0}   />
          </linearGradient>
        </defs>
        <CartesianGrid {...gridStyle} />
        <XAxis
          dataKey="date"
          tickFormatter={d => formatDate(d, 'short')}
          tick={axisStyle}
          axisLine={false}
          tickLine={false}
          interval="preserveStartEnd"
        />
        <YAxis
          tick={axisStyle}
          axisLine={false}
          tickLine={false}
          width={56}
          tickFormatter={v => `₹${formatNumber(v)}`}
        />
        <Tooltip content={<CustomTooltip formatValue={(v) => v ? formatCurrency(v, { compact: true }) : '—'} />} />
        {/* Forecast band (upper) */}
        <Area type="monotone" dataKey="upper"    name="upper bound"  stroke="transparent" fill="url(#forecastBandGrad)" dot={false} />
        {/* Actual data */}
        <Area type="monotone" dataKey={valueKey} name="Actual"       stroke="#7EC845" strokeWidth={2} fill="url(#actualGrad)" dot={false} activeDot={{ r: 4, strokeWidth: 0 }} connectNulls={false} />
        {/* Forecast line */}
        <Line type="monotone" dataKey={forecastKey} name="Forecast" stroke="#7EC845" strokeWidth={2} strokeDasharray="6 3" dot={false} activeDot={{ r: 4, strokeWidth: 0 }} connectNulls={false} />
        {/* Lower bound */}
        <Area type="monotone" dataKey="lower" name="lower bound" stroke="transparent" fill="none" dot={false} />
      </AreaChart>
    </ResponsiveContainer>
  );
}

// ─── Sparkline ────────────────────────────────────────────────────────────────
export function Sparkline({ data, color = '#7EC845', height = 48 }) {
  const points = data || [];
  const normalized = points.map(v => ({ v }));
  return (
    <ResponsiveContainer width="100%" height={height}>
      <AreaChart data={normalized} margin={{ top: 2, right: 0, left: 0, bottom: 0 }}>
        <defs>
          <linearGradient id={`spark-${color.replace('#','')}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%"  stopColor={color} stopOpacity={0.3} />
            <stop offset="95%" stopColor={color} stopOpacity={0}   />
          </linearGradient>
        </defs>
        <Area type="monotone" dataKey="v" stroke={color} strokeWidth={1.5} fill={`url(#spark-${color.replace('#','')})`} dot={false} />
      </AreaChart>
    </ResponsiveContainer>
  );
}
