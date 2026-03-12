import { useState } from 'react'
import { Modal } from './shared.jsx'
import { CATS } from '../constants.js'

export function TxModal({ onClose, onSave }) {
  const [f, sf] = useState({ date: new Date().toISOString().split('T')[0], desc: '', amount: '', type: 'expense', category: 'Food & Dining', tags: '' })
  const upd = k => e => sf(p => ({ ...p, [k]: e.target.value }))
  return (
    <Modal title="Add Transaction" onClose={onClose}>
      <div className="fg"><label className="lbl">Date</label><input className="inp" type="date" value={f.date} onChange={upd('date')} /></div>
      <div className="fg"><label className="lbl">Description</label><input className="inp" placeholder="e.g. Grocery Store" value={f.desc} onChange={upd('desc')} /></div>
      <div className="fg"><label className="lbl">Amount</label><input className="inp" type="number" placeholder="0.00" value={f.amount} onChange={upd('amount')} /></div>
      <div className="fg"><label className="lbl">Type</label>
        <select className="sel" style={{ width: '100%' }} value={f.type} onChange={upd('type')}>
          <option value="expense">Expense</option><option value="income">Income</option>
        </select>
      </div>
      <div className="fg"><label className="lbl">Category</label>
        <select className="sel" style={{ width: '100%' }} value={f.category} onChange={upd('category')}>
          {(f.type === 'income' ? ['Income', ...CATS] : CATS).map(c => <option key={c} value={c}>{c}</option>)}
        </select>
      </div>
      <div className="fg"><label className="lbl">Tags (comma separated)</label><input className="inp" placeholder="e.g. monthly, subscription" value={f.tags} onChange={upd('tags')} /></div>
      <div style={{ display: 'flex', gap: 10, marginTop: 6 }}>
        <button className="btn-g" onClick={onClose} style={{ flex: 1 }}>Cancel</button>
        <button className="btn-p" style={{ flex: 1 }} onClick={() => {
          if (f.desc && f.amount) onSave({ ...f, amount: Number(f.amount), category: f.type === 'income' ? 'Income' : f.category, tags: f.tags ? f.tags.split(',').map(t => t.trim()).filter(Boolean) : [] })
        }}>Save</button>
      </div>
    </Modal>
  )
}

export function BudgetModal({ onClose, onSave }) {
  const [f, sf] = useState({ category: 'Food & Dining', limit: '' })
  const upd = k => e => sf(p => ({ ...p, [k]: e.target.value }))
  return (
    <Modal title="Add Budget" onClose={onClose}>
      <div className="fg"><label className="lbl">Category</label>
        <select className="sel" style={{ width: '100%' }} value={f.category} onChange={upd('category')}>
          {CATS.map(c => <option key={c} value={c}>{c}</option>)}
        </select>
      </div>
      <div className="fg"><label className="lbl">Monthly Limit</label><input className="inp" type="number" placeholder="0.00" value={f.limit} onChange={upd('limit')} /></div>
      <div style={{ display: 'flex', gap: 10, marginTop: 6 }}>
        <button className="btn-g" onClick={onClose} style={{ flex: 1 }}>Cancel</button>
        <button className="btn-p" style={{ flex: 1 }} onClick={() => { if (f.limit) onSave({ ...f, limit: Number(f.limit), period: 'monthly', rollover: false }) }}>Save</button>
      </div>
    </Modal>
  )
}

export function GoalModal({ onClose, onSave }) {
  const [f, sf] = useState({ name: '', target: '', deadline: '', color: '#06c6d4', monthlyContrib: '' })
  const upd = k => e => sf(p => ({ ...p, [k]: e.target.value }))
  const colors = ['#06c6d4', '#f59e0b', '#10b981', '#f43f5e', '#8b5cf6', '#ec4899']
  return (
    <Modal title="New Savings Goal" onClose={onClose}>
      <div className="fg"><label className="lbl">Goal Name</label><input className="inp" placeholder="e.g. Emergency Fund" value={f.name} onChange={upd('name')} /></div>
      <div className="fg"><label className="lbl">Target Amount</label><input className="inp" type="number" placeholder="0.00" value={f.target} onChange={upd('target')} /></div>
      <div className="fg"><label className="lbl">Deadline</label><input className="inp" type="date" value={f.deadline} onChange={upd('deadline')} /></div>
      <div className="fg"><label className="lbl">Monthly Contribution</label><input className="inp" type="number" placeholder="0.00" value={f.monthlyContrib} onChange={upd('monthlyContrib')} /></div>
      <div className="fg"><label className="lbl">Color</label>
        <div style={{ display: 'flex', gap: 8 }}>
          {colors.map(c => <div key={c} onClick={() => sf(p => ({ ...p, color: c }))} style={{ width: 30, height: 30, borderRadius: '50%', background: c, cursor: 'pointer', border: `3px solid ${f.color === c ? 'white' : 'transparent'}`, transition: 'border .15s' }} />)}
        </div>
      </div>
      <div style={{ display: 'flex', gap: 10, marginTop: 6 }}>
        <button className="btn-g" onClick={onClose} style={{ flex: 1 }}>Cancel</button>
        <button className="btn-p" style={{ flex: 1 }} onClick={() => { if (f.name && f.target) onSave({ ...f, target: Number(f.target), monthlyContrib: Number(f.monthlyContrib || 0) }) }}>Create</button>
      </div>
    </Modal>
  )
}

export function ContribModal({ goal, onClose, onSave, fmt }) {
  const [amt, setAmt] = useState('')
  return (
    <Modal title={`Contribute to ${goal.name}`} onClose={onClose}>
      <div style={{ fontSize: 13, color: '#4d6070', marginBottom: 14 }}>{fmt(goal.current)} / {fmt(goal.target)}</div>
      <div className="fg"><label className="lbl">Amount</label><input className="inp" type="number" placeholder="0.00" value={amt} onChange={e => setAmt(e.target.value)} autoFocus /></div>
      <div style={{ display: 'flex', gap: 10, marginTop: 6 }}>
        <button className="btn-g" onClick={onClose} style={{ flex: 1 }}>Cancel</button>
        <button className="btn-p" style={{ flex: 1 }} onClick={() => { if (amt) onSave(Number(amt)) }}>Add</button>
      </div>
    </Modal>
  )
}

export function DebtModal({ onClose, onSave }) {
  const [f, sf] = useState({ name: '', balance: '', rate: '', minPayment: '', type: 'loan' })
  const upd = k => e => sf(p => ({ ...p, [k]: e.target.value }))
  return (
    <Modal title="Add Debt" onClose={onClose}>
      <div className="fg"><label className="lbl">Name</label><input className="inp" placeholder="e.g. Credit Card" value={f.name} onChange={upd('name')} /></div>
      <div className="fg"><label className="lbl">Balance</label><input className="inp" type="number" placeholder="0.00" value={f.balance} onChange={upd('balance')} /></div>
      <div className="fg"><label className="lbl">Interest Rate (APR %)</label><input className="inp" type="number" placeholder="19.99" value={f.rate} onChange={upd('rate')} /></div>
      <div className="fg"><label className="lbl">Min Monthly Payment</label><input className="inp" type="number" placeholder="0.00" value={f.minPayment} onChange={upd('minPayment')} /></div>
      <div className="fg"><label className="lbl">Type</label>
        <select className="sel" style={{ width: '100%' }} value={f.type} onChange={upd('type')}>
          <option value="loan">Loan</option><option value="credit">Credit Card</option><option value="mortgage">Mortgage</option>
        </select>
      </div>
      <div style={{ display: 'flex', gap: 10, marginTop: 6 }}>
        <button className="btn-g" onClick={onClose} style={{ flex: 1 }}>Cancel</button>
        <button className="btn-p" style={{ flex: 1 }} onClick={() => { if (f.name && f.balance) onSave({ ...f, balance: Number(f.balance), rate: Number(f.rate), minPayment: Number(f.minPayment) }) }}>Save</button>
      </div>
    </Modal>
  )
}

export function BillModal({ onClose, onSave }) {
  const [f, sf] = useState({ name: '', amount: '', dueDay: '1', category: 'Utilities' })
  const upd = k => e => sf(p => ({ ...p, [k]: e.target.value }))
  return (
    <Modal title="Add Bill / Subscription" onClose={onClose}>
      <div className="fg"><label className="lbl">Name</label><input className="inp" placeholder="e.g. Internet" value={f.name} onChange={upd('name')} /></div>
      <div className="fg"><label className="lbl">Monthly Amount</label><input className="inp" type="number" placeholder="0.00" value={f.amount} onChange={upd('amount')} /></div>
      <div className="fg"><label className="lbl">Due Day (1–28)</label><input className="inp" type="number" min="1" max="28" value={f.dueDay} onChange={upd('dueDay')} /></div>
      <div className="fg"><label className="lbl">Category</label>
        <select className="sel" style={{ width: '100%' }} value={f.category} onChange={upd('category')}>
          {CATS.map(c => <option key={c} value={c}>{c}</option>)}
        </select>
      </div>
      <div style={{ display: 'flex', gap: 10, marginTop: 6 }}>
        <button className="btn-g" onClick={onClose} style={{ flex: 1 }}>Cancel</button>
        <button className="btn-p" style={{ flex: 1 }} onClick={() => { if (f.name && f.amount) onSave({ ...f, amount: Number(f.amount), dueDay: Number(f.dueDay) }) }}>Save</button>
      </div>
    </Modal>
  )
}

export function AssetModal({ onClose, onSave }) {
  const [f, sf] = useState({ name: '', value: '' })
  const upd = k => e => sf(p => ({ ...p, [k]: e.target.value }))
  return (
    <Modal title="Add Asset" onClose={onClose}>
      <div className="fg"><label className="lbl">Name</label><input className="inp" placeholder="e.g. Savings Account" value={f.name} onChange={upd('name')} /></div>
      <div className="fg"><label className="lbl">Value</label><input className="inp" type="number" placeholder="0.00" value={f.value} onChange={upd('value')} /></div>
      <div style={{ display: 'flex', gap: 10, marginTop: 6 }}>
        <button className="btn-g" onClick={onClose} style={{ flex: 1 }}>Cancel</button>
        <button className="btn-p" style={{ flex: 1 }} onClick={() => { if (f.name && f.value) onSave({ ...f, value: Number(f.value) }) }}>Save</button>
      </div>
    </Modal>
  )
}
