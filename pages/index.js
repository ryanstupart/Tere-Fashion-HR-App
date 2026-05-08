import { useState } from 'react';
import { useRouter } from 'next/router';
import { useApp } from '@/lib/AppContext';

export default function Login() {
  const { login } = useApp();
  const router = useRouter();
  const [username, setUsername] = useState('ryan');
  const [password, setPassword] = useState('Ryan123!');
  const [error, setError] = useState('');
  function submit(e) {
    e.preventDefault();
    try { login(username, password); router.push('/dashboard'); } catch (err) { setError(err.message); }
  }
  return <main className="min-h-screen bg-[radial-gradient(circle_at_top_left,#E8D3A5,transparent_35%),linear-gradient(135deg,#FBF7F0,#F5EFE6)] px-4 py-10">
    <div className="mx-auto grid min-h-[80vh] max-w-6xl items-center gap-10 md:grid-cols-2">
      <section>
        <div className="mb-5 inline-flex rounded-full bg-white/80 px-4 py-2 text-sm font-semibold text-cocoa shadow-soft">Internal Retail Operations • Dev</div>
        <h1 className="text-5xl font-black tracking-tight text-espresso md:text-6xl">Tere Team Portal</h1>
        <p className="mt-5 max-w-xl text-lg leading-8 text-cocoa">A refined mobile-first team portal for product lookup, store visibility, scheduling, requests, and internal communication.</p>
        <div className="mt-8 grid gap-3 sm:grid-cols-3">
          {['AI product finder','Store-aware schedules','CSV product database'].map(x => <div key={x} className="rounded-3xl bg-white/80 p-4 text-sm font-semibold text-espresso shadow-soft">{x}</div>)}
        </div>
      </section>
      <form onSubmit={submit} className="rounded-[34px] border border-white bg-white/90 p-7 shadow-glow backdrop-blur">
        <h2 className="text-2xl font-bold text-espresso">Sign in</h2>
        <p className="mt-1 text-sm text-cocoa">Use one of the seeded accounts. Dev and production will have separate databases.</p>
        <label className="mt-6 block text-sm font-semibold text-espresso">Username</label>
        <input value={username} onChange={e=>setUsername(e.target.value)} className="mt-2 w-full rounded-2xl border border-espresso/10 bg-linen px-4 py-3 outline-none ring-gold/20 focus:ring-4" />
        <label className="mt-4 block text-sm font-semibold text-espresso">Password</label>
        <input type="password" value={password} onChange={e=>setPassword(e.target.value)} className="mt-2 w-full rounded-2xl border border-espresso/10 bg-linen px-4 py-3 outline-none ring-gold/20 focus:ring-4" />
        {error && <p className="mt-3 rounded-2xl bg-red-50 px-4 py-3 text-sm font-semibold text-red-700">{error}</p>}
        <button className="mt-6 w-full rounded-2xl bg-espresso px-5 py-3 font-bold text-white shadow-soft">Enter portal</button>
        <p className="mt-4 text-xs text-cocoa">Try ryan / Ryan123!, tere / Tere123!, martha / Martha123!</p>
      </form>
    </div>
  </main>
}
