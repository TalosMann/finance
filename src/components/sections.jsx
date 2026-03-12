import { useState, useMemo } from 'react'
import {
  AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer
} from 'recharts'
import { CatDot, ChartTooltip } from './shared.jsx'
import { CAT_CLR, CATS, MO, CY, CM, CD, SYMS, fmtDate } from '../constants.js'

// ── Dashboard ──────────────────────────────────────────────────────────────────
export function Dashboard({ fmt, fmtS, netWorth, totalAssets, totalDebts, monthlyIncome, monthlyExpenses, savingsRate, budgetHealth, catSpending, trendData, recentTx }) {
  return (
    <div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 14, marginBottom: 20 }}>
        {[
          { label: 'Net Worth', val: fmtS(netWorth), sub: `Assets ${fmt(totalAssets)} · Debt ${fmt(totalDebts)}`, c: '#06c6d4' },
          { label: 'Monthly Income', val: fmt(monthlyIncome), sub: 'This month', c: '#10b981' },
          { label: 'Monthly Expenses', val: fmt(monthlyExpenses), sub: 'This month', c: '#f43f5e' },
          { label: 'Savings Rate', val: `${savingsRate.toFixed(1)}%`, sub: `${fmt(Math.max(0, monthlyIncome - monthlyExpenses))} saved`, c: '#f59e0b' },
        ].map((s, i) => (
          <div key={i} className="card" style={{ padding: 20 }}>
            <div style={{ fontSize: 11, fontWeight: 700, color: '#4d6070', textTransform: 'uppercase', letterSpacing: '.6px', marginBottom: 8 }}>{s.label}</div>
            <div className="mono" style={{ fontSize: 24, fontWeight: 700, color: s.c, lineHeight: 1.1 }}>{s.val}</div>
            <div style={{ fontSize: 12, color: '#374d61', marginTop: 7 }}>{s.sub}</div>
          </div>
        ))}
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '3fr 2fr', gap: 14, marginBottom: 14 }}>
        <div className="card" style={{ padding: 20 }}>
          <div style={{ fontSize: 13, fontWeight: 600, color: '#7a8fa6', marginBottom: 16 }}>3-Month Income vs Expenses</div>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={trendData} barGap={4}>
              <CartesianGrid strokeDasharray="3 3" stroke="#111d2e" vertical={false} />
              <XAxis dataKey="month" stroke="#2d4060" tick={{ fontSize: 12, fill: '#4d6070' }} />
              <YAxis stroke="#2d4060" tick={{ fontSize: 11, fill: '#4d6070' }} tickFormatter={v => `${v / 1000}k`} />
              <Tooltip content={<ChartTooltip fmt={fmt} />} />
              <Bar dataKey="income" name="Income" fill="#10b981" radius={[5, 5, 0, 0]} />
              <Bar dataKey="expenses" name="Expenses" fill="#f43f5e" radius={[5, 5, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
        <div className="card" style={{ padding: 20 }}>
          <div style={{ fontSize: 13, fontWeight: 600, color: '#7a8fa6', marginBottom: 14 }}>Spending by Category</div>
          {catSpending.length > 0 ? (<>
            <ResponsiveContainer width="100%" height={130}>
              <PieChart>
                <Pie data={catSpending} cx="50%" cy="50%" innerRadius={38} outerRadius={62} dataKey="value" strokeWidth={0}>
                  {catSpending.map((e, i) => <Cell key={i} fill={CAT_CLR[e.name] || '#94a3b8'} />)}
                </Pie>
                <Tooltip formatter={v => fmt(v)} />
              </PieChart>
            </ResponsiveContainer>
            <div>{catSpending.slice(0, 4).map((c, i) => (
              <div key={i} style={{ display: 'flex', justifyContent: 'space-between', padding: '4px 0', fontSize: 12 }}>
                <span style={{ color: '#7a8fa6' }}><CatDot cat={c.name} />{c.name}</span>
                <span className="mono" style={{ color: '#dde6f0', fontWeight: 500 }}>{fmt(c.value)}</span>
              </div>
            ))}</div>
          </>) : <div style={{ color: '#4d6070', fontSize: 13, textAlign: 'center', paddingTop: 50 }}>No expenses this month</div>}
        </div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
        <div className="card" style={{ padding: 20 }}>
          <div style={{ fontSize: 13, fontWeight: 600, color: '#7a8fa6', marginBottom: 16 }}>Budget Health</div>
          {budgetHealth.map(b => (
            <div key={b.id} style={{ marginBottom: 13 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, marginBottom: 5 }}>
                <span style={{ color: '#7a8fa6' }}><CatDot cat={b.category} />{b.category}</span>
                <span className="mono" style={{ color: b.pct > 90 ? '#f43f5e' : b.pct > 70 ? '#f59e0b' : '#7a8fa6', fontSize: 11 }}>{fmt(b.spent)} / {fmt(b.limit)}</span>
              </div>
              <div className="pb-track" style={{ height: 5 }}>
                <div className="pb-fill" style={{ width: `${b.pct}%`, height: 5, background: b.pct > 90 ? '#f43f5e' : b.pct > 70 ? '#f59e0b' : '#06c6d4' }} />
              </div>
            </div>
          ))}
        </div>
        <div className="card" style={{ padding: 20 }}>
          <div style={{ fontSize: 13, fontWeight: 600, color: '#7a8fa6', marginBottom: 14 }}>Recent Transactions</div>
          {recentTx.map(t => (
            <div key={t.id} className="tx-row">
              <div style={{ width: 34, height: 34, borderRadius: 9, background: '#080d18', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 15, flexShrink: 0 }}>{t.type === 'income' ? '💰' : '💸'}</div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: 13, fontWeight: 500, color: '#c0cfe0', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{t.desc}</div>
                <div style={{ fontSize: 11, color: '#374d61' }}>{fmtDate(t.date)} · {t.category}</div>
              </div>
              <div className="mono" style={{ fontSize: 13, fontWeight: 700, color: t.type === 'income' ? '#10b981' : '#f43f5e', flexShrink: 0 }}>{t.type === 'income' ? '+' : '-'}{fmt(t.amount)}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

// ── Transactions ───────────────────────────────────────────────────────────────
export function Transactions({ txs, fmt, onAdd, onDelete }) {
  const [search, setSearch] = useState('')
  const [catF, setCatF] = useState('All')
  const [typeF, setTypeF] = useState('All')
  const filtered = useMemo(() => txs.filter(t => {
    if (search && !t.desc.toLowerCase().includes(search.toLowerCase())) return false
    if (catF !== 'All' && t.category !== catF) return false
    if (typeF !== 'All' && t.type !== typeF) return false
    return true
  }).sort((a, b) => new Date(b.date) - new Date(a.date)), [txs, search, catF, typeF])
  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 18 }}>
        <div><div style={{ fontSize: 20, fontWeight: 700, color: '#dde6f0' }}>Transactions</div><div style={{ fontSize: 13, color: '#4d6070', marginTop: 3 }}>{txs.length} records</div></div>
        <button className="btn-p" onClick={onAdd}>+ Add Transaction</button>
      </div>
      <div className="card" style={{ padding: 14, marginBottom: 14, display: 'flex', gap: 10, flexWrap: 'wrap' }}>
        <input className="inp" placeholder="🔍  Search..." value={search} onChange={e => setSearch(e.target.value)} style={{ flex: 1, minWidth: 160 }} />
        <select className="sel" value={catF} onChange={e => setCatF(e.target.value)}>
          <option value="All">All Categories</option>
          <option value="Income">Income</option>
          {CATS.map(c => <option key={c} value={c}>{c}</option>)}
        </select>
        <select className="sel" value={typeF} onChange={e => setTypeF(e.target.value)}>
          <option value="All">All Types</option>
          <option value="income">Income</option>
          <option value="expense">Expense</option>
        </select>
      </div>
      <div className="card" style={{ overflow: 'hidden' }}>
        <table>
          <thead><tr><th>Date</th><th>Description</th><th>Category</th><th>Tags</th><th style={{ textAlign: 'right' }}>Amount</th><th></th></tr></thead>
          <tbody>{filtered.map(t => (
            <tr key={t.id}>
              <td style={{ color: '#4d6070', fontSize: 12, whiteSpace: 'nowrap' }}>{fmtDate(t.date)}</td>
              <td style={{ fontWeight: 500, color: '#c0cfe0' }}>{t.desc}</td>
              <td style={{ fontSize: 12 }}><CatDot cat={t.category} /><span style={{ color: '#7a8fa6' }}>{t.category}</span></td>
              <td>{t.tags?.map(tg => <span key={tg} style={{ background: '#080d18', border: '1px solid #1a2740', borderRadius: 5, padding: '1px 7px', fontSize: 11, color: '#4d6070', marginRight: 4 }}>{tg}</span>)}</td>
              <td style={{ textAlign: 'right' }}><span className="mono" style={{ fontWeight: 700, color: t.type === 'income' ? '#10b981' : '#f43f5e' }}>{t.type === 'income' ? '+' : '-'}{fmt(t.amount)}</span></td>
              <td><button className="btn-danger" onClick={() => onDelete(t.id)}>✕</button></td>
            </tr>
          ))}</tbody>
        </table>
        {filtered.length === 0 && <div style={{ padding: 40, textAlign: 'center', color: '#374d61' }}>No transactions found</div>}
      </div>
    </div>
  )
}

// ── Budgets ────────────────────────────────────────────────────────────────────
export function Budgets({ budgetHealth, fmt, onAdd, onDelete }) {
  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 18 }}>
        <div><div style={{ fontSize: 20, fontWeight: 700, color: '#dde6f0' }}>Budgets</div><div style={{ fontSize: 13, color: '#4d6070', marginTop: 3 }}>Monthly tracking</div></div>
        <button className="btn-p" onClick={onAdd}>+ Add Budget</button>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(260px,1fr))', gap: 14, marginBottom: 20 }}>
        {budgetHealth.map(b => (
          <div key={b.id} className="card" style={{ padding: 20 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: 10 }}>
              <div style={{ fontSize: 13, fontWeight: 600, color: '#7a8fa6' }}><CatDot cat={b.category} />{b.category}</div>
              <button className="btn-danger" onClick={() => onDelete(b.id)}>✕</button>
            </div>
            <div className="mono" style={{ fontSize: 26, fontWeight: 700, color: b.pct > 90 ? '#f43f5e' : b.pct > 70 ? '#f59e0b' : '#dde6f0', marginBottom: 3 }}>{fmt(b.spent)}</div>
            <div style={{ fontSize: 12, color: '#374d61', marginBottom: 12 }}>of {fmt(b.limit)} budget</div>
            <div className="pb-track" style={{ height: 7 }}>
              <div className="pb-fill" style={{ width: `${b.pct}%`, height: 7, background: b.pct > 90 ? '#f43f5e' : b.pct > 70 ? '#f59e0b' : '#06c6d4' }} />
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11, color: '#4d6070', marginTop: 6 }}>
              <span>{b.pct.toFixed(0)}% used</span>
              <span>{fmt(Math.max(0, b.limit - b.spent))} left</span>
            </div>
          </div>
        ))}
      </div>
      <div className="card" style={{ padding: 20 }}>
        <div style={{ fontSize: 13, fontWeight: 600, color: '#7a8fa6', marginBottom: 16 }}>Budget vs Actual</div>
        <ResponsiveContainer width="100%" height={220}>
          <BarChart data={budgetHealth} layout="vertical" barGap={3}>
            <CartesianGrid strokeDasharray="3 3" stroke="#111d2e" horizontal={false} />
            <XAxis type="number" stroke="#2d4060" tick={{ fontSize: 11, fill: '#4d6070' }} tickFormatter={v => `$${v}`} />
            <YAxis type="category" dataKey="category" stroke="#2d4060" tick={{ fontSize: 11, fill: '#7a8fa6' }} width={100} />
            <Tooltip formatter={v => fmt(v)} />
            <Bar dataKey="limit" name="Budget" fill="#162033" radius={[0, 5, 5, 0]} />
            <Bar dataKey="spent" name="Spent" fill="#06c6d4" radius={[0, 5, 5, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}

// ── Income ─────────────────────────────────────────────────────────────────────
export function Income({ transactions, trendData, fmt }) {
  const inc = transactions.filter(t => t.type === 'income').sort((a, b) => new Date(b.date) - new Date(a.date))
  const total = inc.reduce((s, t) => s + t.amount, 0)
  const salary = inc.filter(t => t.tags?.includes('salary')).reduce((s, t) => s + t.amount, 0)
  const other = inc.filter(t => !t.tags?.includes('salary')).reduce((s, t) => s + t.amount, 0)
  return (
    <div>
      <div style={{ marginBottom: 18 }}><div style={{ fontSize: 20, fontWeight: 700, color: '#dde6f0' }}>Income Tracking</div></div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 14, marginBottom: 20 }}>
        {[{ l: 'Total Income', v: fmt(total), c: '#10b981' }, { l: 'Regular (Salary)', v: fmt(salary), c: '#06c6d4' }, { l: 'Irregular / Other', v: fmt(other), c: '#f59e0b' }].map((s, i) => (
          <div key={i} className="card" style={{ padding: 20 }}><div style={{ fontSize: 11, fontWeight: 700, color: '#4d6070', textTransform: 'uppercase', letterSpacing: '.6px', marginBottom: 8 }}>{s.l}</div><div className="mono" style={{ fontSize: 24, fontWeight: 700, color: s.c }}>{s.v}</div></div>
        ))}
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '3fr 2fr', gap: 14 }}>
        <div className="card" style={{ padding: 20 }}>
          <div style={{ fontSize: 13, fontWeight: 600, color: '#7a8fa6', marginBottom: 16 }}>Monthly Income Trend</div>
          <ResponsiveContainer width="100%" height={200}>
            <AreaChart data={trendData}>
              <defs><linearGradient id="ig" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#10b981" stopOpacity={.25} /><stop offset="95%" stopColor="#10b981" stopOpacity={0} /></linearGradient></defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#111d2e" vertical={false} />
              <XAxis dataKey="month" stroke="#2d4060" tick={{ fontSize: 12, fill: '#4d6070' }} />
              <YAxis stroke="#2d4060" tick={{ fontSize: 11, fill: '#4d6070' }} tickFormatter={v => `${v / 1000}k`} />
              <Tooltip content={<ChartTooltip fmt={fmt} />} />
              <Area type="monotone" dataKey="income" name="Income" stroke="#10b981" fill="url(#ig)" strokeWidth={2.5} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
        <div className="card" style={{ padding: 20 }}>
          <div style={{ fontSize: 13, fontWeight: 600, color: '#7a8fa6', marginBottom: 14 }}>Income Log</div>
          <div style={{ maxHeight: 220, overflowY: 'auto' }}>
            {inc.slice(0, 12).map(t => (
              <div key={t.id} className="tx-row">
                <div style={{ flex: 1 }}><div style={{ fontSize: 13, fontWeight: 500, color: '#c0cfe0' }}>{t.desc}</div><div style={{ fontSize: 11, color: '#374d61' }}>{fmtDate(t.date)}</div></div>
                <div className="mono" style={{ fontSize: 13, fontWeight: 700, color: '#10b981' }}>+{fmt(t.amount)}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

// ── Reports ────────────────────────────────────────────────────────────────────
export function Reports({ transactions, fmt }) {
  const [range, setRange] = useState('3m')
  const months = { '1m': 1, '3m': 3, '6m': 6, '1y': 12 }[range]
  const cutoff = useMemo(() => { const d = new Date(); d.setMonth(d.getMonth() - months); return d }, [months])
  const filtered = useMemo(() => transactions.filter(t => new Date(t.date + 'T12:00:00') >= cutoff), [transactions, cutoff])
  const catData = useMemo(() => { const m = {}; filtered.filter(t => t.type === 'expense').forEach(t => { m[t.category] = (m[t.category] || 0) + t.amount }); return Object.entries(m).map(([name, value]) => ({ name, value })).sort((a, b) => b.value - a.value) }, [filtered])
  const monthlyData = useMemo(() => {
    const m = {}
    filtered.forEach(t => { const d = new Date(t.date + 'T12:00:00'); const k = `${MO[d.getMonth()]} ${String(d.getFullYear()).slice(2)}`; if (!m[k]) m[k] = { month: k, income: 0, expenses: 0, _ts: d.getTime() }; if (t.type === 'income') m[k].income += t.amount; else m[k].expenses += t.amount })
    return Object.values(m).sort((a, b) => a._ts - b._ts)
  }, [filtered])
  const totalSpend = catData.reduce((s, c) => s + c.value, 0)
  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 18 }}>
        <div><div style={{ fontSize: 20, fontWeight: 700, color: '#dde6f0' }}>Reports & Analytics</div></div>
        <div style={{ display: 'flex', gap: 6 }}>{['1m', '3m', '6m', '1y'].map(r => <button key={r} className={`chip${range === r ? ' on' : ''}`} onClick={() => setRange(r)}>{r.toUpperCase()}</button>)}</div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '3fr 2fr', gap: 14 }}>
        <div className="card" style={{ padding: 20 }}>
          <div style={{ fontSize: 13, fontWeight: 600, color: '#7a8fa6', marginBottom: 16 }}>Monthly Trends</div>
          <ResponsiveContainer width="100%" height={210}>
            <AreaChart data={monthlyData}>
              <defs>
                <linearGradient id="ig2" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#10b981" stopOpacity={.2} /><stop offset="95%" stopColor="#10b981" stopOpacity={0} /></linearGradient>
                <linearGradient id="eg2" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#f43f5e" stopOpacity={.2} /><stop offset="95%" stopColor="#f43f5e" stopOpacity={0} /></linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#111d2e" vertical={false} />
              <XAxis dataKey="month" stroke="#2d4060" tick={{ fontSize: 11, fill: '#4d6070' }} />
              <YAxis stroke="#2d4060" tick={{ fontSize: 11, fill: '#4d6070' }} tickFormatter={v => `${v / 1000}k`} />
              <Tooltip content={<ChartTooltip fmt={fmt} />} />
              <Area type="monotone" dataKey="income" name="Income" stroke="#10b981" fill="url(#ig2)" strokeWidth={2} />
              <Area type="monotone" dataKey="expenses" name="Expenses" stroke="#f43f5e" fill="url(#eg2)" strokeWidth={2} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
        <div className="card" style={{ padding: 20 }}>
          <div style={{ fontSize: 13, fontWeight: 600, color: '#7a8fa6', marginBottom: 14 }}>Category Breakdown</div>
          {catData.length > 0 ? <>
            <ResponsiveContainer width="100%" height={120}>
              <PieChart><Pie data={catData} cx="50%" cy="50%" outerRadius={55} dataKey="value" strokeWidth={0}>
                {catData.map((e, i) => <Cell key={i} fill={CAT_CLR[e.name] || '#94a3b8'} />)}
              </Pie><Tooltip formatter={v => fmt(v)} /></PieChart>
            </ResponsiveContainer>
            <div style={{ maxHeight: 120, overflowY: 'auto', marginTop: 8 }}>
              {catData.map((c, i) => (
                <div key={i} style={{ display: 'flex', justifyContent: 'space-between', padding: '4px 0', borderBottom: '1px solid #0a1020', fontSize: 12 }}>
                  <span style={{ color: '#7a8fa6' }}><CatDot cat={c.name} />{c.name}</span>
                  <span className="mono" style={{ color: '#dde6f0' }}>{fmt(c.value)} <span style={{ color: '#4d6070' }}>({totalSpend ? (c.value / totalSpend * 100).toFixed(0) : 0}%)</span></span>
                </div>
              ))}
            </div>
          </> : <div style={{ color: '#374d61', textAlign: 'center', paddingTop: 50 }}>No data</div>}
        </div>
      </div>
    </div>
  )
}

// ── Goals ──────────────────────────────────────────────────────────────────────
export function Goals({ goals, fmt, onAdd, onDelete, onContrib }) {
  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 18 }}>
        <div><div style={{ fontSize: 20, fontWeight: 700, color: '#dde6f0' }}>Savings Goals</div></div>
        <button className="btn-p" onClick={onAdd}>+ New Goal</button>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(280px,1fr))', gap: 14 }}>
        {goals.map(g => {
          const pct = Math.min((g.current / g.target) * 100, 100)
          const remaining = g.target - g.current
          const eta = g.monthlyContrib > 0 ? Math.ceil(remaining / g.monthlyContrib) : null
          return (
            <div key={g.id} className="card" style={{ padding: 24, borderTop: `3px solid ${g.color}` }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 10 }}>
                <div style={{ fontSize: 15, fontWeight: 700, color: '#dde6f0' }}>{g.name}</div>
                <button className="btn-danger" onClick={() => onDelete(g.id)}>✕</button>
              </div>
              <div className="mono" style={{ fontSize: 30, fontWeight: 800, color: g.color, margin: '8px 0 4px' }}>{fmt(g.current)}</div>
              <div style={{ fontSize: 13, color: '#4d6070', marginBottom: 14 }}>of {fmt(g.target)} goal</div>
              <div className="pb-track" style={{ height: 9 }}><div className="pb-fill" style={{ width: `${pct}%`, height: 9, background: g.color }} /></div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, color: '#4d6070', marginTop: 7 }}>
                <span>{pct.toFixed(1)}% complete</span>
                <span>Due {new Date(g.deadline + 'T12:00:00').toLocaleDateString('en', { month: 'short', year: 'numeric' })}</span>
              </div>
              {eta && <div style={{ fontSize: 12, color: '#7a8fa6', marginTop: 6 }}>≈ {eta} mo at {fmt(g.monthlyContrib)}/mo</div>}
              <button className="btn-p" onClick={() => onContrib(g)} style={{ marginTop: 16, width: '100%' }}>+ Add Contribution</button>
            </div>
          )
        })}
      </div>
    </div>
  )
}

// ── Debt ───────────────────────────────────────────────────────────────────────
export function Debt({ debts, fmt, onAdd, onDelete }) {
  const [strategy, setStrategy] = useState('avalanche')
  const [extra, setExtra] = useState(200)
  const totDebt = debts.reduce((s, d) => s + d.balance, 0)
  const totMin = debts.reduce((s, d) => s + d.minPayment, 0)
  const payoff = useMemo(() => {
    const ordered = strategy === 'avalanche' ? [...debts].sort((a, b) => b.rate - a.rate) : [...debts].sort((a, b) => a.balance - b.balance)
    let months = 0, interest = 0
    const bal = ordered.map(d => ({ ...d }))
    while (bal.some(d => d.balance > 0) && months < 360) {
      months++
      let avail = Number(extra) || 0
      bal.forEach((d, i) => {
        if (d.balance <= 0) return
        const int = d.balance * (d.rate / 100 / 12)
        interest += int
        const pay = Math.min(d.balance + int, d.minPayment + (i === 0 ? avail : 0))
        d.balance = Math.max(0, d.balance + int - pay)
        if (d.balance === 0) avail += ordered[i].minPayment
      })
    }
    return { months, interest }
  }, [debts, strategy, extra])
  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 18 }}>
        <div><div style={{ fontSize: 20, fontWeight: 700, color: '#dde6f0' }}>Debt Management</div></div>
        <button className="btn-p" onClick={onAdd}>+ Add Debt</button>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 14, marginBottom: 20 }}>
        {[{ l: 'Total Debt', v: fmt(totDebt), c: '#f43f5e' }, { l: 'Min Payments/mo', v: fmt(totMin), c: '#f59e0b' }, { l: 'Payoff Time', v: `${payoff.months} mo`, c: '#06c6d4' }].map((s, i) => (
          <div key={i} className="card" style={{ padding: 20 }}><div style={{ fontSize: 11, fontWeight: 700, color: '#4d6070', textTransform: 'uppercase', letterSpacing: '.6px', marginBottom: 8 }}>{s.l}</div><div className="mono" style={{ fontSize: 24, fontWeight: 700, color: s.c }}>{s.v}</div></div>
        ))}
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
        <div>{debts.map(d => (
          <div key={d.id} className="card" style={{ padding: 18, marginBottom: 12 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
              <div><div style={{ fontWeight: 600, color: '#dde6f0' }}>{d.name}</div><div style={{ fontSize: 12, color: '#4d6070', marginTop: 2 }}>{d.type} · {d.rate}% APR</div></div>
              <button className="btn-danger" onClick={() => onDelete(d.id)}>✕</button>
            </div>
            <div className="mono" style={{ fontSize: 26, fontWeight: 700, color: '#f43f5e', marginBottom: 4 }}>{fmt(d.balance)}</div>
            <div style={{ fontSize: 12, color: '#4d6070' }}>Min: {fmt(d.minPayment)}/mo · Interest: {fmt(d.balance * d.rate / 100 / 12)}/mo</div>
          </div>
        ))}</div>
        <div className="card" style={{ padding: 20 }}>
          <div style={{ fontSize: 13, fontWeight: 600, color: '#7a8fa6', marginBottom: 16 }}>Payoff Calculator</div>
          <div className="fg">
            <label className="lbl">Strategy</label>
            <div style={{ display: 'flex', gap: 8 }}>
              <button className={`chip${strategy === 'avalanche' ? ' on' : ''}`} onClick={() => setStrategy('avalanche')}>Avalanche</button>
              <button className={`chip${strategy === 'snowball' ? ' on' : ''}`} onClick={() => setStrategy('snowball')}>Snowball</button>
            </div>
            <div style={{ fontSize: 11, color: '#374d61', marginTop: 6 }}>{strategy === 'avalanche' ? 'Highest rate first — minimizes total interest' : 'Smallest balance first — builds motivation'}</div>
          </div>
          <div className="fg">
            <label className="lbl">Extra Monthly Payment</label>
            <input className="inp" type="number" value={extra} onChange={e => setExtra(e.target.value)} min="0" />
          </div>
          <div style={{ background: '#070d18', borderRadius: 10, padding: 16 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 10, fontSize: 13 }}>
              <span style={{ color: '#7a8fa6' }}>Payoff Time</span>
              <span className="mono" style={{ color: '#06c6d4', fontWeight: 700 }}>{payoff.months} months</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13 }}>
              <span style={{ color: '#7a8fa6' }}>Total Interest</span>
              <span className="mono" style={{ color: '#f59e0b', fontWeight: 700 }}>{fmt(payoff.interest)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

// ── Bills ──────────────────────────────────────────────────────────────────────
export function Bills({ bills, fmt, onAdd, onDelete }) {
  const withDue = bills.map(b => ({ ...b, daysUntil: b.dueDay >= CD ? b.dueDay - CD : 30 - CD + b.dueDay, isPast: b.dueDay < CD })).sort((a, b) => a.daysUntil - b.daysUntil)
  const total = bills.reduce((s, b) => s + b.amount, 0)
  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 18 }}>
        <div><div style={{ fontSize: 20, fontWeight: 700, color: '#dde6f0' }}>Bills & Subscriptions</div><div style={{ fontSize: 13, color: '#4d6070', marginTop: 3 }}>Monthly total: {fmt(total)}</div></div>
        <button className="btn-p" onClick={onAdd}>+ Add Bill</button>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(220px,1fr))', gap: 12 }}>
        {withDue.map(b => {
          const urgency = !b.isPast && b.daysUntil <= 3 ? '#f43f5e' : b.daysUntil <= 7 ? '#f59e0b' : '#06c6d4'
          return (
            <div key={b.id} className="card" style={{ padding: 18, borderLeft: `3px solid ${b.isPast ? '#2d4060' : urgency}` }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
                <div style={{ fontWeight: 600, color: '#dde6f0' }}>{b.name}</div>
                <button className="btn-danger" onClick={() => onDelete(b.id)}>✕</button>
              </div>
              <div className="mono" style={{ fontSize: 22, fontWeight: 700, color: '#dde6f0', marginBottom: 4 }}>{fmt(b.amount)}</div>
              <div style={{ fontSize: 12, color: '#4d6070', marginBottom: 8 }}>{b.category}</div>
              <div style={{ fontSize: 12, color: b.isPast ? '#374d61' : urgency, fontWeight: 500 }}>
                {b.isPast ? `Passed (day ${b.dueDay})` : b.daysUntil === 0 ? '⚠️ Due Today' : `Due in ${b.daysUntil} day${b.daysUntil !== 1 ? 's' : ''}`}
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

// ── Settings ───────────────────────────────────────────────────────────────────
export function Settings({ data, setData, onAddAsset, onDeleteAsset }) {
  const [confirmClear, setConfirmClear] = useState(null)
  const fmt = n => `${SYMS[data.settings?.currency || 'USD']}${Number(n).toLocaleString('en', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
  const totalAssets = data.assets.reduce((s, a) => s + a.value, 0)

  const clearOptions = [
    { label: 'Past Hour', desc: 'Transactions from today', key: 'hour',
      fn: d => { const today = new Date().toISOString().split('T')[0]; return { ...d, transactions: d.transactions.filter(t => t.date !== today) } } },
    { label: 'Past Week', desc: 'Last 7 days of transactions', key: 'week',
      fn: d => { const c = new Date(); c.setDate(c.getDate() - 7); const cs = c.toISOString().split('T')[0]; return { ...d, transactions: d.transactions.filter(t => t.date < cs) } } },
    { label: 'Past Month', desc: 'Last 30 days of transactions', key: 'month',
      fn: d => { const c = new Date(); c.setDate(c.getDate() - 30); const cs = c.toISOString().split('T')[0]; return { ...d, transactions: d.transactions.filter(t => t.date < cs) } } },
    { label: 'All Data', desc: 'Transactions, budgets, goals, debts, bills, assets', key: 'all',
      fn: d => ({ transactions: [], budgets: [], goals: [], debts: [], bills: [], assets: [], settings: d.settings }) },
  ]

  const exportCSV = () => {
    const rows = [['Date', 'Description', 'Category', 'Type', 'Amount', 'Tags'], ...data.transactions.map(t => [t.date, `"${t.desc}"`, t.category, t.type, t.amount, t.tags?.join(';')])].map(r => r.join(',')).join('\n')
    const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([rows], { type: 'text/csv' })); a.download = 'transactions.csv'; a.click()
  }
  const exportJSON = () => {
    const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' })); a.download = 'finance-backup.json'; a.click()
  }
  const importJSON = e => {
    const f = e.target.files[0]; if (!f) return
    const r = new FileReader(); r.onload = ev => { try { setData(JSON.parse(ev.target.result)) } catch { alert('Invalid backup file') } }; r.readAsText(f)
    e.target.value = ''
  }
  return (
    <div>
      <div style={{ marginBottom: 18 }}><div style={{ fontSize: 20, fontWeight: 700, color: '#dde6f0' }}>Settings</div></div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14, marginBottom: 14 }}>
        <div className="card" style={{ padding: 24 }}>
          <div style={{ fontWeight: 600, color: '#7a8fa6', marginBottom: 14 }}>Currency</div>
          <select className="sel" style={{ width: '100%' }} value={data.settings?.currency || 'USD'} onChange={e => setData(d => ({ ...d, settings: { ...d.settings, currency: e.target.value } }))}>
            {Object.keys(SYMS).map(c => <option key={c} value={c}>{c} ({SYMS[c]})</option>)}
          </select>
        </div>
        <div className="card" style={{ padding: 24 }}>
          <div style={{ fontWeight: 600, color: '#7a8fa6', marginBottom: 14 }}>Data Management</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 9 }}>
            <button className="btn-g" onClick={exportCSV} style={{ textAlign: 'left' }}>📊 Export Transactions (CSV)</button>
            <button className="btn-g" onClick={exportJSON} style={{ textAlign: 'left' }}>💾 Export Full Backup (JSON)</button>
            <label className="btn-g" style={{ textAlign: 'left', cursor: 'pointer' }}>📂 Import Backup (JSON)<input type="file" accept=".json" onChange={importJSON} style={{ display: 'none' }} /></label>
          </div>
        </div>
      </div>
      <div className="card" style={{ padding: 24, marginBottom: 14 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
          <div style={{ fontWeight: 600, color: '#7a8fa6' }}>Assets <span className="mono" style={{ color: '#dde6f0', marginLeft: 8 }}>{fmt(totalAssets)}</span></div>
          <button className="btn-p" onClick={onAddAsset}>+ Add Asset</button>
        </div>
        <table>
          <thead><tr><th>Name</th><th style={{ textAlign: 'right' }}>Value</th><th></th></tr></thead>
          <tbody>{data.assets.map(a => (
            <tr key={a.id}>
              <td style={{ color: '#c0cfe0', fontWeight: 500 }}>{a.name}</td>
              <td style={{ textAlign: 'right' }} className="mono">{fmt(a.value)}</td>
              <td><button className="btn-danger" onClick={() => onDeleteAsset(a.id)}>✕</button></td>
            </tr>
          ))}</tbody>
        </table>
      </div>

      <div className="card" style={{ padding: 24, border: '1px solid #2d1525' }}>
        <div style={{ fontSize: 13, fontWeight: 700, color: '#f43f5e', marginBottom: 4, textTransform: 'uppercase', letterSpacing: '.6px' }}>⚠ Danger Zone</div>
        <div style={{ fontSize: 12, color: '#4d6070', marginBottom: 18 }}>Permanently delete data. This cannot be undone.</div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(200px,1fr))', gap: 10 }}>
          {clearOptions.map(opt => (
            <div key={opt.key} style={{ background: '#070d18', border: '1px solid #2d1525', borderRadius: 10, padding: 16 }}>
              <div style={{ fontWeight: 600, color: '#f43f5e', fontSize: 14, marginBottom: 4 }}>Clear {opt.label}</div>
              <div style={{ fontSize: 11, color: '#4d6070', marginBottom: 12 }}>{opt.desc}</div>
              {confirmClear === opt.key ? (
                <div>
                  <div style={{ fontSize: 12, color: '#f59e0b', marginBottom: 8 }}>Are you sure?</div>
                  <div style={{ display: 'flex', gap: 6 }}>
                    <button className="btn-g" onClick={() => setConfirmClear(null)} style={{ flex: 1, padding: '6px 0', fontSize: 12 }}>Cancel</button>
                    <button style={{ flex: 1, padding: '6px 0', fontSize: 12, background: '#f43f5e', color: '#fff', border: 'none', borderRadius: 7, cursor: 'pointer', fontFamily: "'Outfit',sans-serif", fontWeight: 600 }}
                      onClick={() => { setData(opt.fn(data)); setConfirmClear(null) }}>Delete</button>
                  </div>
                </div>
              ) : (
                <button className="btn-danger" onClick={() => setConfirmClear(opt.key)} style={{ width: '100%', padding: '7px 0', fontSize: 12, borderRadius: 7 }}>Clear {opt.label}</button>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
