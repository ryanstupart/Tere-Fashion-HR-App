import { useState } from 'react';
import Layout from '@/components/Layout';
import { useApp, roleCanManage } from '@/lib/AppContext';

export default function Requests() {
  const { currentUser, timeOffRequests, updateTimeOff } = useApp();
  const [availabilityMsg, setAvailabilityMsg] = useState('');
  const canManage = roleCanManage(currentUser);
  function submitAvailability(e) {
    e.preventDefault();
    const week = e.currentTarget.week.value;
    const diff = (new Date(week) - new Date()) / (1000*60*60*24);
    if (diff < 14) setAvailabilityMsg('Availability must be submitted at least two weeks in advance.');
    else setAvailabilityMsg('Availability submitted for manager review.');
  }
  return <Layout title="Availability & Time Off" subtitle="Two-week availability rule and manager approval workflows.">
    <div className="grid gap-6 lg:grid-cols-2">
      <section className="rounded-[32px] bg-white p-6 shadow-soft"><h2 className="text-xl font-black text-espresso">Submit availability</h2><form onSubmit={submitAvailability} className="mt-4 space-y-4"><input name="week" type="date" className="w-full rounded-2xl border border-espresso/10 bg-linen px-4 py-3"/><textarea placeholder="Example: Mon 10-6, Tue unavailable..." className="h-32 w-full rounded-2xl border border-espresso/10 bg-linen px-4 py-3"/><button className="rounded-2xl bg-gold px-5 py-3 font-black text-white">Submit availability</button>{availabilityMsg && <p className="font-bold text-cocoa">{availabilityMsg}</p>}</form></section>
      <section className="rounded-[32px] bg-white p-6 shadow-soft"><h2 className="text-xl font-black text-espresso">Time-off requests</h2><div className="mt-4 space-y-3">{timeOffRequests.map(r=><div key={r.id} className="rounded-3xl bg-linen p-4"><div className="flex items-start justify-between gap-3"><div><p className="font-black text-espresso">{r.employeeName}</p><p className="text-sm text-cocoa">{r.start} to {r.end}</p><p className="text-sm text-cocoa">{r.reason}</p></div><span className="rounded-full bg-white px-3 py-1 text-xs font-black capitalize text-cocoa">{r.status}</span></div>{canManage && r.status==='pending' && <div className="mt-4 flex gap-2"><button onClick={()=>updateTimeOff(r.id,{status:'approved'})} className="rounded-full bg-sage px-4 py-2 text-sm font-black text-white">Approve</button><button onClick={()=>updateTimeOff(r.id,{status:'denied'})} className="rounded-full bg-espresso px-4 py-2 text-sm font-black text-white">Deny</button></div>}</div>)}</div></section>
    </div>
  </Layout>
}
