import { useState } from 'react';
import Layout from '@/components/Layout';
import { useApp, roleCanAdmin } from '@/lib/AppContext';

export default function Employees() {
  const { currentUser, users, stores, updateUser } = useApp();
  const [filter, setFilter] = useState('all');
  if (!roleCanAdmin(currentUser)) return <Layout title="Team"><p className="rounded-3xl bg-white p-6 shadow-soft">You do not have permission to manage employees.</p></Layout>;
  const team = users.filter(u => u.role !== 'owner' && (filter==='all' || u.stores.includes(filter)));
  function toggleStore(user, storeId) {
    const storesList = user.stores.includes(storeId) ? user.stores.filter(s=>s!==storeId) : [...user.stores, storeId];
    updateUser(user.id, { stores: storesList.length ? storesList : [storeId] });
  }
  return <Layout title="Employee Store Assignments" subtitle="Admins and owners can assign who works in Chamblee, Duluth, or both for better visibility.">
    <div className="mb-5 flex gap-3"><select value={filter} onChange={e=>setFilter(e.target.value)} className="rounded-2xl border border-espresso/10 bg-white px-4 py-3 shadow-soft"><option value="all">All employees</option>{stores.map(s=><option key={s.id} value={s.id}>{s.name}</option>)}</select></div>
    <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">{team.map(u => <div key={u.id} className="rounded-[28px] bg-white p-5 shadow-soft"><div className="flex items-start justify-between"><div><h3 className="text-xl font-black text-espresso">{u.name}</h3><p className="text-sm capitalize text-cocoa">{u.role} • @{u.username}</p></div><span className="rounded-full bg-linen px-3 py-1 text-xs font-bold text-cocoa">{u.active?'Active':'Inactive'}</span></div><div className="mt-5 flex flex-wrap gap-2">{stores.map(s => <button key={s.id} onClick={()=>toggleStore(u,s.id)} className={`rounded-full px-4 py-2 text-sm font-black ${u.stores.includes(s.id)?'bg-espresso text-white':'bg-linen text-cocoa'}`}>{s.name}</button>)}</div><p className="mt-4 text-sm text-cocoa">Current visibility: {u.stores.map(id=>stores.find(s=>s.id===id)?.name).join(', ')}</p></div>)}</div>
  </Layout>
}
