import { useState } from 'react';
import Layout from '@/components/Layout';
import { useApp } from '@/lib/AppContext';

export default function Messages() {
  const { users, currentUser, announcements, addAnnouncement } = useApp();
  const [note, setNote] = useState('');
  function post(e) { e.preventDefault(); addAnnouncement({ title:e.currentTarget.title.value, body:e.currentTarget.body.value, storeTarget:e.currentTarget.storeTarget.value }); e.currentTarget.reset(); setNote('Announcement posted.'); }
  return <Layout title="Messages & Announcements" subtitle="Lightweight communication center for team updates and future threaded messages.">
    <div className="grid gap-6 lg:grid-cols-[.9fr_1.1fr]">
      <form onSubmit={post} className="rounded-[32px] bg-white p-6 shadow-soft"><h2 className="text-xl font-black text-espresso">Post announcement</h2><input name="title" placeholder="Title" className="mt-4 w-full rounded-2xl border border-espresso/10 bg-linen px-4 py-3"/><textarea name="body" placeholder="Message" className="mt-3 h-32 w-full rounded-2xl border border-espresso/10 bg-linen px-4 py-3"/><select name="storeTarget" className="mt-3 w-full rounded-2xl border border-espresso/10 bg-linen px-4 py-3"><option value="all">All employees</option><option value="chamblee">Chamblee only</option><option value="duluth">Duluth only</option></select><button className="mt-4 rounded-2xl bg-espresso px-5 py-3 font-black text-white">Post</button>{note && <p className="mt-3 font-bold text-gold">{note}</p>}</form>
      <section className="rounded-[32px] bg-white p-6 shadow-soft"><h2 className="text-xl font-black text-espresso">Announcement feed</h2><div className="mt-4 space-y-3">{announcements.map(a=><article key={a.id} className="rounded-3xl bg-linen p-4"><p className="font-black text-espresso">{a.title}</p><p className="mt-2 text-cocoa">{a.body}</p><p className="mt-2 text-xs font-bold uppercase tracking-wide text-gold">Target: {a.storeTarget}</p></article>)}</div></section>
    </div>
  </Layout>
}
