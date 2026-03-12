export const SYMS = { USD: '$', CNY: '¥', EUR: '€', GBP: '£', JPY: '¥' }
export const MO = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec']
export const CAT_CLR = {
  'Food & Dining': '#f59e0b', 'Transport': '#06c6d4', 'Housing': '#8b5cf6',
  'Entertainment': '#f43f5e', 'Shopping': '#ec4899', 'Health': '#10b981',
  'Utilities': '#6366f1', 'Education': '#14b8a6', 'Other': '#94a3b8'
}
export const CATS = Object.keys(CAT_CLR)

const NOW = new Date()
export const CY = NOW.getFullYear()
export const CM = NOW.getMonth()
export const CD = NOW.getDate()
const mkDate = (y, m, d) => new Date(y, m, d).toISOString().split('T')[0]

export const SEED = {
  transactions: [
    { id:1, date:mkDate(CY,CM,1), desc:'Monthly Salary', amount:8000, type:'income', category:'Income', tags:['salary'] },
    { id:2, date:mkDate(CY,CM,2), desc:'Rent Payment', amount:2200, type:'expense', category:'Housing', tags:['monthly'] },
    { id:3, date:mkDate(CY,CM,3), desc:'Grocery Store', amount:115, type:'expense', category:'Food & Dining', tags:[] },
    { id:4, date:mkDate(CY,CM,5), desc:'Metro Card', amount:30, type:'expense', category:'Transport', tags:[] },
    { id:5, date:mkDate(CY,CM,6), desc:'Netflix', amount:15.99, type:'expense', category:'Entertainment', tags:['subscription'] },
    { id:6, date:mkDate(CY,CM,7), desc:'Freelance Design', amount:1500, type:'income', category:'Income', tags:['freelance'] },
    { id:7, date:mkDate(CY,CM,8), desc:'Restaurant', amount:72, type:'expense', category:'Food & Dining', tags:[] },
    { id:8, date:mkDate(CY,CM,10), desc:'Gym Membership', amount:45, type:'expense', category:'Health', tags:['subscription'] },
    { id:9, date:mkDate(CY,CM,11), desc:'Electric Bill', amount:88, type:'expense', category:'Utilities', tags:[] },
    { id:10, date:mkDate(CY,CM,12), desc:'Online Shopping', amount:145, type:'expense', category:'Shopping', tags:[] },
    { id:11, date:mkDate(CY,CM-1,1), desc:'Monthly Salary', amount:8000, type:'income', category:'Income', tags:['salary'] },
    { id:12, date:mkDate(CY,CM-1,2), desc:'Rent Payment', amount:2200, type:'expense', category:'Housing', tags:['monthly'] },
    { id:13, date:mkDate(CY,CM-1,5), desc:'Grocery Store', amount:132, type:'expense', category:'Food & Dining', tags:[] },
    { id:14, date:mkDate(CY,CM-1,8), desc:'Uber', amount:42, type:'expense', category:'Transport', tags:[] },
    { id:15, date:mkDate(CY,CM-1,12), desc:'Doctor Visit', amount:60, type:'expense', category:'Health', tags:[] },
    { id:16, date:mkDate(CY,CM-1,15), desc:'Amazon Order', amount:195, type:'expense', category:'Shopping', tags:[] },
    { id:17, date:mkDate(CY,CM-1,20), desc:'Performance Bonus', amount:500, type:'income', category:'Income', tags:['bonus'] },
    { id:18, date:mkDate(CY,CM-2,1), desc:'Monthly Salary', amount:8000, type:'income', category:'Income', tags:['salary'] },
    { id:19, date:mkDate(CY,CM-2,2), desc:'Rent Payment', amount:2200, type:'expense', category:'Housing', tags:['monthly'] },
    { id:20, date:mkDate(CY,CM-2,10), desc:'Grocery Store', amount:98, type:'expense', category:'Food & Dining', tags:[] },
    { id:21, date:mkDate(CY,CM-2,14), desc:'Spotify', amount:9.99, type:'expense', category:'Entertainment', tags:['subscription'] },
    { id:22, date:mkDate(CY,CM-2,18), desc:'Side Project', amount:800, type:'income', category:'Income', tags:['freelance'] },
    { id:23, date:mkDate(CY,CM-2,22), desc:'Internet Bill', amount:60, type:'expense', category:'Utilities', tags:[] },
  ],
  budgets: [
    { id:1, category:'Food & Dining', limit:400, period:'monthly', rollover:false },
    { id:2, category:'Transport', limit:150, period:'monthly', rollover:false },
    { id:3, category:'Housing', limit:2300, period:'monthly', rollover:false },
    { id:4, category:'Entertainment', limit:100, period:'monthly', rollover:false },
    { id:5, category:'Shopping', limit:300, period:'monthly', rollover:false },
    { id:6, category:'Health', limit:200, period:'monthly', rollover:false },
    { id:7, category:'Utilities', limit:200, period:'monthly', rollover:false },
  ],
  goals: [
    { id:1, name:'Emergency Fund', target:20000, current:8500, deadline:mkDate(CY+1,0,1), color:'#06c6d4', monthlyContrib:500 },
    { id:2, name:'Vacation Fund', target:5000, current:1200, deadline:mkDate(CY,11,1), color:'#f59e0b', monthlyContrib:200 },
  ],
  debts: [
    { id:1, name:'Student Loan', balance:15000, rate:4.5, minPayment:300, type:'loan' },
    { id:2, name:'Credit Card', balance:2300, rate:19.99, minPayment:100, type:'credit' },
  ],
  bills: [
    { id:1, name:'Rent', amount:2200, dueDay:1, category:'Housing' },
    { id:2, name:'Netflix', amount:15.99, dueDay:6, category:'Entertainment' },
    { id:3, name:'Gym', amount:45, dueDay:10, category:'Health' },
    { id:4, name:'Electric', amount:88, dueDay:15, category:'Utilities' },
    { id:5, name:'Internet', amount:60, dueDay:20, category:'Utilities' },
    { id:6, name:'Spotify', amount:9.99, dueDay:1, category:'Entertainment' },
  ],
  assets: [
    { id:1, name:'Savings Account', value:15000 },
    { id:2, name:'Investment Portfolio', value:8500 },
    { id:3, name:'Cash on Hand', value:800 },
  ],
  settings: { currency: 'USD' },
}

let _id = 200
export const gid = () => ++_id
export const fmtDate = s => {
  const d = new Date(s + 'T12:00:00')
  return d.toLocaleDateString('en', { month: 'short', day: 'numeric' })
}
