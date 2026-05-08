import Layout from '@/components/Layout';
import { useApp, roleCanManage } from '@/lib/AppContext';
import Link from 'next/link';
import { CalendarDays, Camera, ClipboardCheck, MapPin, PackageSearch, Users } from 'lucide-react';

export default function Dashboard() {
  const { currentUser, shifts, products, timeOffRequests, stores } = useApp();
  const myShift = shifts.find(s => s.employeeId === currentUser?.id) || shifts[0];
  const store = stores.find(st => st.id === myShift?.storeId);
  const cards = [
    { href:'/products', icon:Camera, title:'Scan product', body:'Open the camera finder and compare against the imported database.' },
    { href:'/schedule', icon:CalendarDays, title: roleCanManage(currentUser) ? 'Build schedule' : 'My schedule', body:'View shifts with clear Chamblee/Duluth location labels.' },
    { href:'/requests', icon:ClipboardCheck, title:'Availability & requests', body:'Submit availability and review time-off workflows.' },
    ...(roleCanManage(currentUser) ? [{ href:'/employees', icon:Users, title:'Store assignments', body:'Assign employees to Chamblee, Duluth, or both.' }] : [])
  ];
  return <Layout title={`Welcome, ${currentUser?.name}`} subtitle="A smoother command center for Tere Fashion operations.">
    <div className="grid gap-5 lg:grid-cols-[1.1fr_.9fr]">
      <section className="rounded-[32px] bg-espresso p-6 text-white shadow-glow">
        <p className="text-sm font-semibold text-goldSoft">Next shift preview</p>
        <h2 className="mt-3 text-3xl font-black">{myShift?.day}, {myShift?.start} – {myShift?.end}</h2>
        <p className="mt-2 flex items-center gap-2 text-goldSoft"><MapPin size={18}/> You are working in {store?.name || 'a store'}.</p>
        <p className="mt-4 text-white/75">Role: {myShift?.role}. Notes: {myShift?.notes || 'No notes'}.</p>
      </section>
      <section className="grid gap-4 sm:grid-cols-3 lg:grid-cols-1">
        <Stat label="Products imported" value={products.length} />
        <Stat label="Open requests" value={timeOffRequests.filter(r=>r.status==='pending').length} />
        <Stat label="Stores" value="2" />
      </section>
    </div>
    <div className="mt-6 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
      {cards.map(c => <Link key={c.href} href={c.href} className="rounded-[28px] bg-white p-5 text-espresso no-underline shadow-soft transition hover:-translate-y-1 hover:shadow-glow"><c.icon className="text-gold"/><h3 className="mt-4 text-lg font-bold">{c.title}</h3><p className="mt-2 text-sm leading-6 text-cocoa">{c.body}</p></Link>)}
    </div>
  </Layout>
}
function Stat({label,value}) { return <div className="rounded-[28px] bg-white p-5 shadow-soft"><p className="text-sm font-semibold text-cocoa">{label}</p><p className="mt-2 text-3xl font-black text-espresso">{value}</p></div> }
