import Link from 'next/link';
import { useRouter } from 'next/router';
import { Bell, CalendarDays, Camera, Home, LogOut, MessageCircle, Users, Upload, ClipboardCheck } from 'lucide-react';
import { useApp, roleCanAdmin, roleCanManage } from '@/lib/AppContext';

const baseNav = [
  { href: '/dashboard', label: 'Home', icon: Home },
  { href: '/products', label: 'Finder', icon: Camera },
  { href: '/schedule', label: 'Schedule', icon: CalendarDays },
  { href: '/requests', label: 'Requests', icon: ClipboardCheck },
  { href: '/messages', label: 'Messages', icon: MessageCircle }
];

export default function Layout({ children, title, subtitle }) {
  const router = useRouter();
  const { currentUser, logout, ready } = useApp();
  if (!ready) return <div className="min-h-screen bg-cream" />;
  if (!currentUser && router.pathname !== '/') {
    if (typeof window !== 'undefined') router.replace('/');
    return null;
  }

  const nav = [...baseNav];
  if (roleCanManage(currentUser)) nav.push({ href: '/employees', label: 'Team', icon: Users });
  if (roleCanAdmin(currentUser)) nav.push({ href: '/import', label: 'Import', icon: Upload });

  return (
    <div className="min-h-screen overflow-hidden bg-[radial-gradient(circle_at_top_left,rgba(232,211,165,.75),transparent_32%),radial-gradient(circle_at_80%_0,rgba(110,125,93,.14),transparent_28%),linear-gradient(135deg,#FBF7F0,#F5EFE6)]">
      <header className="sticky top-0 z-30 border-b border-espresso/10 bg-cream/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3">
          <Link href="/dashboard" className="flex items-center gap-3 no-underline">
            <div className="grid h-12 w-12 place-items-center rounded-3xl bg-gradient-to-br from-espresso to-cocoa text-sm font-black text-goldSoft shadow-glow">TF</div>
            <div>
              <p className="text-sm font-black tracking-wide text-espresso">Tere Team Portal</p>
              <p className="text-xs font-semibold capitalize text-cocoa">{process.env.NEXT_PUBLIC_APP_ENV || 'development'} workspace</p>
            </div>
          </Link>
          <div className="flex items-center gap-3">
            <button className="hidden rounded-full border border-espresso/10 bg-white/80 p-2 text-cocoa shadow-soft sm:block"><Bell size={18}/></button>
            <div className="hidden rounded-full bg-white/80 px-4 py-2 text-right shadow-soft sm:block">
              <p className="text-sm font-black text-espresso">{currentUser?.name}</p>
              <p className="text-xs capitalize text-cocoa">{currentUser?.role}</p>
            </div>
            <button onClick={logout} className="rounded-full bg-espresso px-4 py-2 text-sm font-black text-white shadow-soft transition hover:-translate-y-0.5"><LogOut className="inline" size={15}/> Sign out</button>
          </div>
        </div>
      </header>
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-6 px-4 pb-24 pt-6 md:grid-cols-[230px_1fr] md:pb-8">
        <aside className="hidden rounded-[32px] border border-white/90 bg-white/75 p-3 shadow-soft backdrop-blur md:block">
          <div className="mb-3 rounded-[24px] bg-gradient-to-br from-espresso to-cocoa p-4 text-white">
            <p className="text-xs font-black uppercase tracking-wide text-goldSoft">Workspace</p>
            <p className="mt-1 text-lg font-black">Variedades Tere</p>
            <p className="mt-2 text-xs text-white/70">Product lookup, scheduling, and store operations.</p>
          </div>
          <nav className="space-y-1">
            {nav.map(item => <NavLink key={item.href} item={item} active={router.pathname.startsWith(item.href)} />)}
          </nav>
        </aside>
        <main>
          {(title || subtitle) && <div className="mb-6 rounded-[32px] border border-white/80 bg-white/70 p-5 shadow-soft backdrop-blur md:p-6"><h1 className="text-3xl font-black tracking-tight text-espresso md:text-4xl">{title}</h1><p className="mt-2 max-w-3xl text-sm leading-6 text-cocoa md:text-base">{subtitle}</p></div>}
          {children}
        </main>
      </div>
      <nav className="fixed bottom-0 left-0 right-0 z-40 border-t border-espresso/10 bg-white/95 px-2 py-2 shadow-[0_-8px_30px_rgba(45,36,31,.08)] backdrop-blur md:hidden">
        <div className="grid grid-cols-5 gap-1">
          {baseNav.map(item => <MobileNav key={item.href} item={item} active={router.pathname.startsWith(item.href)} />)}
        </div>
      </nav>
    </div>
  );
}
function NavLink({ item, active }) {
  const Icon = item.icon;
  return <Link href={item.href} className={`flex items-center gap-3 rounded-2xl px-3 py-3 text-sm font-black no-underline transition ${active ? 'bg-goldSoft text-espresso shadow-sm' : 'text-cocoa hover:bg-linen hover:text-espresso'}`}><Icon size={18}/>{item.label}</Link>;
}
function MobileNav({ item, active }) {
  const Icon = item.icon;
  return <Link href={item.href} className={`flex flex-col items-center gap-1 rounded-2xl py-2 text-[11px] font-black no-underline ${active ? 'bg-goldSoft text-espresso' : 'text-cocoa'}`}><Icon size={18}/>{item.label}</Link>;
}
