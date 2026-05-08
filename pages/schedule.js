import { useMemo, useState } from 'react';
import Layout from '@/components/Layout';
import { useApp, roleCanManage } from '@/lib/AppContext';
import { Clock, MapPin, Plus, Save, Trash2, X } from 'lucide-react';

const days = ['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday'];

export default function Schedule() {
  const { currentUser, users, shifts, stores, updateShift, addShift, deleteShift } = useApp();
  const canManage = roleCanManage(currentUser);
  const [storeFilter, setStoreFilter] = useState('all');
  const [dragging, setDragging] = useState(null);
  const [editing, setEditing] = useState(null);
  const employees = users.filter(u => u.role === 'employee');
  const visibleShifts = useMemo(() => shifts.filter(s => storeFilter === 'all' || s.storeId === storeFilter), [shifts, storeFilter]);

  function drop(day, employeeId) {
    if (!dragging || !canManage) return;
    const employee = users.find(u => u.id === employeeId);
    updateShift(dragging, { day, employeeId, employeeName: employee?.name });
    setDragging(null);
  }

  function newShift() {
    const e = employees[0];
    addShift({ employeeId:e.id, employeeName:e.name, day:'Monday', date:'2026-06-01', start:'10:00', end:'18:00', storeId:e.stores[0] || 'chamblee', role:'Sales Associate', notes:'' });
  }

  if (!canManage) return <EmployeeSchedule />;
  return <Layout title="Schedule Builder" subtitle="Drag shifts across employees and days, then click a shift to edit time, store, role, notes, and assigned employee.">
    <div className="mb-6 overflow-hidden rounded-[34px] border border-white/80 bg-gradient-to-br from-white via-cream to-goldSoft/40 p-5 shadow-glow md:p-7">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <p className="text-xs font-black uppercase tracking-wide text-gold">Working schedule prototype</p>
          <h2 className="mt-2 text-3xl font-black tracking-tight text-espresso">A more visual schedule with editable shift details.</h2>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-cocoa">Each shift card shows the store location and can be moved by drag-and-drop. Click any shift to edit its start/end time and details.</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <select value={storeFilter} onChange={e=>setStoreFilter(e.target.value)} className="rounded-2xl border border-espresso/10 bg-white px-4 py-3 font-semibold text-espresso shadow-soft">
            <option value="all">All stores</option>{stores.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
          </select>
          <button onClick={newShift} className="rounded-2xl bg-espresso px-5 py-3 font-bold text-white shadow-soft transition hover:-translate-y-0.5"><Plus className="inline" size={17}/> Add shift</button>
        </div>
      </div>
    </div>

    <div className="overflow-auto rounded-[32px] border border-white/80 bg-white p-4 shadow-soft">
      <div className="min-w-[1080px] grid" style={{gridTemplateColumns:'200px repeat(7, minmax(130px,1fr))'}}>
        <div className="sticky left-0 z-10 bg-white p-3 font-black text-cocoa">Employee</div>{days.map(d => <div key={d} className="p-3 text-center font-black text-espresso">{d.slice(0,3)}</div>)}
        {employees.map(emp => <Row key={emp.id} emp={emp} days={days} shifts={visibleShifts.filter(s=>s.employeeId===emp.id)} stores={stores} onDrag={setDragging} onDrop={drop} canManage={canManage} onEdit={setEditing}/>) }
      </div>
    </div>
    {editing && <ShiftEditor shift={editing} users={users} stores={stores} onClose={()=>setEditing(null)} onSave={(updates)=>{updateShift(editing.id, updates); setEditing(null)}} onDelete={()=>{deleteShift(editing.id); setEditing(null)}} />}
  </Layout>
}
function Row({ emp, days, shifts, stores, onDrag, onDrop, canManage, onEdit }) {
  return <>
    <div className="sticky left-0 z-10 border-t border-espresso/10 bg-white p-3"><p className="font-black text-espresso">{emp.name}</p><p className="text-xs text-cocoa">Assigned: {emp.stores.map(s=>stores.find(st=>st.id===s)?.name).join(', ')}</p></div>
    {days.map(day => <div key={day} onDragOver={e=>e.preventDefault()} onDrop={()=>onDrop(day, emp.id)} className="min-h-[122px] border-t border-l border-espresso/10 bg-cream/25 p-2">
      {shifts.filter(s=>s.day===day).map(s => <Shift key={s.id} shift={s} store={stores.find(st=>st.id===s.storeId)} onDrag={onDrag} canManage={canManage} onEdit={onEdit}/>) }
    </div>)}
  </>
}
function Shift({ shift, store, onDrag, canManage, onEdit }) {
  return <button draggable={canManage} onDragStart={()=>onDrag(shift.id)} onClick={()=>onEdit(shift)} className={`mb-2 w-full cursor-pointer rounded-2xl p-3 text-left text-white shadow-soft transition hover:-translate-y-0.5 ${shift.storeId==='duluth'?'bg-duluth':'bg-chamblee'}`}>
    <p className="font-black"><Clock className="inline" size={13}/> {shift.start}–{shift.end}</p>
    <p className="mt-1 text-xs opacity-90"><MapPin className="inline" size={12}/> {store?.name}</p>
    <p className="text-xs opacity-90">{shift.role}</p>
    {shift.notes && <p className="mt-1 line-clamp-2 text-[11px] opacity-80">{shift.notes}</p>}
  </button>
}
function ShiftEditor({ shift, users, stores, onClose, onSave, onDelete }) {
  const employees = users.filter(u => u.role === 'employee');
  const [form, setForm] = useState({ ...shift });
  function set(field, value) {
    if (field === 'employeeId') {
      const employee = users.find(u=>u.id===value);
      setForm(prev=>({ ...prev, employeeId: value, employeeName: employee?.name || prev.employeeName }));
    } else {
      setForm(prev=>({ ...prev, [field]: value }));
    }
  }
  return <div className="fixed inset-0 z-50 overflow-auto bg-espresso/40 p-3 backdrop-blur-sm md:p-8">
    <div className="mx-auto max-w-2xl overflow-hidden rounded-[34px] bg-cream shadow-glow">
      <div className="flex items-center justify-between border-b border-espresso/10 bg-white px-5 py-4">
        <div><p className="text-xs font-black uppercase tracking-wide text-gold">Edit shift</p><h3 className="text-xl font-black text-espresso">{form.employeeName} • {form.day}</h3></div>
        <button onClick={onClose} className="rounded-full bg-linen p-2 text-espresso"><X size={20}/></button>
      </div>
      <div className="grid gap-4 p-5 md:grid-cols-2">
        <Field label="Employee"><select value={form.employeeId} onChange={e=>set('employeeId', e.target.value)} className="input">{employees.map(e=><option key={e.id} value={e.id}>{e.name}</option>)}</select></Field>
        <Field label="Day"><select value={form.day} onChange={e=>set('day', e.target.value)} className="input">{days.map(d=><option key={d}>{d}</option>)}</select></Field>
        <Field label="Start time"><input type="time" value={form.start} onChange={e=>set('start', e.target.value)} className="input"/></Field>
        <Field label="End time"><input type="time" value={form.end} onChange={e=>set('end', e.target.value)} className="input"/></Field>
        <Field label="Location"><select value={form.storeId} onChange={e=>set('storeId', e.target.value)} className="input">{stores.map(s=><option key={s.id} value={s.id}>{s.name}</option>)}</select></Field>
        <Field label="Role / position"><input value={form.role || ''} onChange={e=>set('role', e.target.value)} className="input" placeholder="Sales Associate"/></Field>
        <div className="md:col-span-2"><Field label="Notes"><textarea value={form.notes || ''} onChange={e=>set('notes', e.target.value)} className="input min-h-[100px]" placeholder="Shift notes, responsibilities, coverage notes..."/></Field></div>
      </div>
      <div className="flex flex-col-reverse gap-3 border-t border-espresso/10 bg-white p-5 sm:flex-row sm:justify-between">
        <button onClick={onDelete} className="rounded-2xl bg-red-50 px-5 py-3 font-black text-red-700"><Trash2 className="inline" size={16}/> Delete shift</button>
        <div className="flex gap-3"><button onClick={onClose} className="rounded-2xl bg-linen px-5 py-3 font-black text-cocoa">Cancel</button><button onClick={()=>onSave(form)} className="rounded-2xl bg-gold px-5 py-3 font-black text-white"><Save className="inline" size={16}/> Save changes</button></div>
      </div>
    </div>
    <style jsx>{`.input{width:100%;border-radius:1rem;border:1px solid rgba(45,36,31,.10);background:#F5EFE6;padding:.75rem 1rem;outline:none}.input:focus{box-shadow:0 0 0 4px rgba(184,138,45,.18);}`}</style>
  </div>
}
function Field({ label, children }) { return <label className="block"><span className="mb-2 block text-sm font-black text-espresso">{label}</span>{children}</label> }
function EmployeeSchedule() {
  const { currentUser, shifts, stores } = useApp();
  const my = shifts.filter(s=>s.employeeId===currentUser?.id);
  return <Layout title="My Schedule" subtitle="Clear mobile shift cards with your assigned work location.">
    <div className="grid gap-4 md:grid-cols-2">{my.map(s => { const store=stores.find(st=>st.id===s.storeId); return <div key={s.id} className="rounded-[28px] bg-white p-5 shadow-soft"><p className="text-sm font-semibold text-cocoa">Your shift</p><h3 className="mt-2 text-2xl font-black text-espresso">{s.day}</h3><p className="mt-2 text-cocoa">{s.start} – {s.end}</p><p className="mt-3 rounded-2xl bg-goldSoft px-4 py-3 font-black text-espresso">You are working in {store?.name}.</p><p className="mt-3 text-sm text-cocoa">Role: {s.role}</p>{s.notes && <p className="mt-2 text-sm text-cocoa">Notes: {s.notes}</p>}</div>})}</div>
  </Layout>
}
