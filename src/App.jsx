import { useState, useEffect, useMemo } from 'react'
import { SYMS, MO, CAT_CLR, CY, CM, SEED, gid } from './constants.js'
import { Dashboard, Transactions, Budgets, Income, Reports, Goals, Debt, Bills, Settings } from './components/sections.jsx'
import { TxModal, BudgetModal, GoalModal, ContribModal, DebtModal, BillModal, AssetModal } from './components/modals.jsx'

const TABS = [
  { id: 'dashboard', label: 'Dashboard' },
  { id: 'transactions', label: 'Transactions' },
  { id: 'budgets', label: 'Budgets' },
  { id: 'income', label: 'Income' },
  { id: 'reports', label: 'Reports' },
  { id: 'goals', label: 'Goals' },
  { id: 'debt', label: 'Debt' },
  { id: 'bills', label: 'Bills' },
  { id: 'settings', label: 'Settings' },
]

export default function App() {
  const [tab, setTab] = useState('dashboard')
  const [modal, setModal] = useState(null)
  const [data, setData] = useState(() => {
    try { const s = localStorage.getItem('financeos-data'); return s ? JSON.parse(s) : SEED } catch { return SEED }
  })

  useEffect(() => { try { localStorage.setItem('financeos-data', JSON.stringify(data)) } catch {} }, [data])

  const sym = SYMS[data.settings?.currency || 'USD']
  const fmt = n => `${sym}${Number(n).toLocaleString('en', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
  const fmtS = n => Math.abs(n) >= 10000 ? `${n < 0 ? '-' : ''}${sym}${(Math.abs(n) / 1000).toFixed(1)}k` : fmt(n)

  const curTx = useMemo(() => data.transactions.filter(t => { const d = new Date(t.date + 'T12:00:00'); return d.getFullYear() === CY && d.getMonth() === CM }), [data.transactions])
  const monthlyIncome = useMemo(() => curTx.filter(t => t.type === 'income').reduce((s, t) => s + t.amount, 0), [curTx])
  const monthlyExpenses = useMemo(() => curTx.filter(t => t.type === 'expense').reduce((s, t) => s + t.amount, 0), [curTx])
  const savingsRate = monthlyIncome > 0 ? ((monthlyIncome - monthlyExpenses) / monthlyIncome * 100) : 0
  const totalAssets = data.assets.reduce((s, a) => s + a.value, 0)
  const totalDebts = data.debts.reduce((s, d) => s + d.balance, 0)
  const netWorth = totalAssets - totalDebts
  const catSpending = useMemo(() => { const m = {}; curTx.filter(t => t.type === 'expense').forEach(t => { m[t.category] = (m[t.category] || 0) + t.amount }); return Object.entries(m).map(([name, value]) => ({ name, value })).sort((a, b) => b.value - a.value) }, [curTx])
  const trendData = useMemo(() => [CM - 2, CM - 1, CM].map(m => { const txs = data.transactions.filter(t => { const d = new Date(t.date + 'T12:00:00'); return d.getFullYear() === CY && d.getMonth() === m }); return { month: MO[(m + 12) % 12], income: txs.filter(t => t.type === 'income').reduce((s, t) => s + t.amount, 0), expenses: txs.filter(t => t.type === 'expense').reduce((s, t) => s + t.amount, 0) } }), [data.transactions])
  const budgetHealth = useMemo(() => data.budgets.map(b => { const spent = curTx.filter(t => t.type === 'expense' && t.category === b.category).reduce((s, t) => s + t.amount, 0); return { ...b, spent, pct: b.limit > 0 ? Math.min((spent / b.limit) * 100, 100) : 0 } }), [data.budgets, curTx])
  const recentTx = [...data.transactions].sort((a, b) => new Date(b.date) - new Date(a.date)).slice(0, 6)

  const upd = (k, v) => setData(d => ({ ...d, [k]: v }))
  const addTx = tx => upd('transactions', [...data.transactions, { ...tx, id: gid() }])
  const delTx = id => upd('transactions', data.transactions.filter(t => t.id !== id))
  const addBudget = b => upd('budgets', [...data.budgets, { ...b, id: gid() }])
  const delBudget = id => upd('budgets', data.budgets.filter(b => b.id !== id))
  const addGoal = g => upd('goals', [...data.goals, { ...g, id: gid(), current: 0 }])
  const delGoal = id => upd('goals', data.goals.filter(g => g.id !== id))
  const addContrib = (gid_, amt) => upd('goals', data.goals.map(g => g.id === gid_ ? { ...g, current: Math.min(g.current + amt, g.target) } : g))
  const addDebt = d => upd('debts', [...data.debts, { ...d, id: gid() }])
  const delDebt = id => upd('debts', data.debts.filter(d => d.id !== id))
  const addBill = b => upd('bills', [...data.bills, { ...b, id: gid() }])
  const delBill = id => upd('bills', data.bills.filter(b => b.id !== id))
  const addAsset = a => upd('assets', [...data.assets, { ...a, id: gid() }])
  const delAsset = id => upd('assets', data.assets.filter(a => a.id !== id))

  return (
    <div style={{ minHeight: '100vh', background: '#060b14', color: '#dde6f0' }}>
      {/* Nav */}
      <div style={{ background: '#060b14', borderBottom: '1px solid #0f1c2e', padding: '0 20px', display: 'flex', alignItems: 'center', gap: 6, height: 56, position: 'sticky', top: 0, zIndex: 100, overflowX: 'auto' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginRight: 20, flexShrink: 0 }}>
          <div style={{ width: 30, height: 30, background: 'linear-gradient(135deg,#0d9aff,#06c6d4)', borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 14 }}>💎</div>
          <span style={{ fontWeight: 800, fontSize: 16, color: '#dde6f0', letterSpacing: '-.2px' }}>FinanceOS</span>
        </div>
        {TABS.map(t => (
          <button key={t.id} className={`tab tab-${tab === t.id ? 'on' : 'off'}`} onClick={() => setTab(t.id)}>{t.label}</button>
        ))}
      </div>

      {/* Content */}
      <div style={{ padding: '22px 20px', maxWidth: 1200, margin: '0 auto' }}>
        {tab === 'dashboard' && <Dashboard fmt={fmt} fmtS={fmtS} netWorth={netWorth} totalAssets={totalAssets} totalDebts={totalDebts} monthlyIncome={monthlyIncome} monthlyExpenses={monthlyExpenses} savingsRate={savingsRate} budgetHealth={budgetHealth} catSpending={catSpending} trendData={trendData} recentTx={recentTx} />}
        {tab === 'transactions' && <Transactions txs={data.transactions} fmt={fmt} onAdd={() => setModal('tx')} onDelete={delTx} />}
        {tab === 'budgets' && <Budgets budgetHealth={budgetHealth} fmt={fmt} onAdd={() => setModal('budget')} onDelete={delBudget} />}
        {tab === 'income' && <Income transactions={data.transactions} trendData={trendData} fmt={fmt} />}
        {tab === 'reports' && <Reports transactions={data.transactions} fmt={fmt} />}
        {tab === 'goals' && <Goals goals={data.goals} fmt={fmt} onAdd={() => setModal('goal')} onDelete={delGoal} onContrib={g => setModal({ type: 'contrib', goal: g })} />}
        {tab === 'debt' && <Debt debts={data.debts} fmt={fmt} onAdd={() => setModal('debt')} onDelete={delDebt} />}
        {tab === 'bills' && <Bills bills={data.bills} fmt={fmt} onAdd={() => setModal('bill')} onDelete={delBill} />}
        {tab === 'settings' && <Settings data={data} setData={setData} onAddAsset={() => setModal('asset')} onDeleteAsset={delAsset} />}
      </div>

      {/* Modals */}
      {modal === 'tx' && <TxModal onClose={() => setModal(null)} onSave={tx => { addTx(tx); setModal(null) }} />}
      {modal === 'budget' && <BudgetModal onClose={() => setModal(null)} onSave={b => { addBudget(b); setModal(null) }} />}
      {modal === 'goal' && <GoalModal onClose={() => setModal(null)} onSave={g => { addGoal(g); setModal(null) }} />}
      {modal?.type === 'contrib' && <ContribModal goal={modal.goal} fmt={fmt} onClose={() => setModal(null)} onSave={amt => { addContrib(modal.goal.id, amt); setModal(null) }} />}
      {modal === 'debt' && <DebtModal onClose={() => setModal(null)} onSave={d => { addDebt(d); setModal(null) }} />}
      {modal === 'bill' && <BillModal onClose={() => setModal(null)} onSave={b => { addBill(b); setModal(null) }} />}
      {modal === 'asset' && <AssetModal onClose={() => setModal(null)} onSave={a => { addAsset(a); setModal(null) }} />}
    </div>
  )
}
