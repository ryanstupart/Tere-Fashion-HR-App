import { useState } from 'react';
import Layout from '@/components/Layout';
import { useApp, roleCanAdmin } from '@/lib/AppContext';

function parseCsv(text) {
  const rows = [];
  let cur = '', row = [], inQuotes = false;
  for (let i=0;i<text.length;i++) {
    const ch=text[i], next=text[i+1];
    if (ch==='"' && inQuotes && next==='"') { cur+='"'; i++; }
    else if (ch==='"') inQuotes=!inQuotes;
    else if (ch===',' && !inQuotes) { row.push(cur); cur=''; }
    else if ((ch==='\n' || ch==='\r') && !inQuotes) { if (cur || row.length) { row.push(cur); rows.push(row); row=[]; cur=''; } if(ch==='\r'&&next==='\n') i++; }
    else cur+=ch;
  }
  if (cur || row.length) { row.push(cur); rows.push(row); }
  const headers = rows.shift()?.map(h=>h.trim()) || [];
  return rows.map(r => Object.fromEntries(headers.map((h,i)=>[h, r[i] || ''])));
}
function normalizeImageUrl(url) {
  if (!url) return '';
  const clean = String(url).trim();
  if (!clean) return '';
  if (clean.startsWith('//')) return `https:${clean}`;
  if (clean.startsWith('http://') || clean.startsWith('https://')) return clean;
  if (clean.includes('~mv2') || clean.startsWith('3ade')) return `https://static.wixstatic.com/media/${clean}`;
  return clean;
}
function splitImages(value) {
  return [...new Set(String(value || '').split(';').map(normalizeImageUrl).filter(Boolean))];
}
function mapRows(rows) {
  const groups = new Map();
  rows.forEach(r => { const id = r.handleId || r.sku || r.name; if (!groups.has(id)) groups.set(id, []); groups.get(id).push(r); });
  return Array.from(groups.entries()).map(([id, list]) => {
    const f=list[0];
    const images=[...new Set(list.flatMap(r=>splitImages(r.productImageUrl)))];
    const skus=[...new Set(list.map(r=>r.sku).filter(Boolean))];
    return { id: id.replace(/[^a-z0-9]/gi,'-'), handleId:id, name:f.name || 'Untitled product', brand:f.brand || 'Unknown', sku:skus[0] || '', allSkus: skus, styleNumber: skus[0] || '', modelName:f.name || '', color:'', category:f.collection || 'Products', description:f.description || '', price:f.price || '', inventory:f.inventory || '', images, storeAvailability:['Chamblee','Duluth'], active:true, migrationStatus:'Imported in app', notes:'' };
  });
}
export default function ImportProducts() {
  const { currentUser, addImportedProducts } = useApp();
  const [preview, setPreview] = useState([]); const [message, setMessage] = useState('');
  if (!roleCanAdmin(currentUser)) return <Layout title="Import Products"><p className="rounded-3xl bg-white p-6 shadow-soft">Admins and owners only.</p></Layout>;
  async function fileChanged(e) { const file=e.target.files[0]; if(!file)return; const text=await file.text(); const mapped=mapRows(parseCsv(text)); setPreview(mapped); setMessage(`${mapped.length} products ready to import.`); }
  return <Layout title="CSV Product Import" subtitle="Upload Wix/catalog CSV files into the internal product database. Preview first, then import.">
    <div className="rounded-[32px] bg-white p-6 shadow-soft"><input type="file" accept=".csv" onChange={fileChanged} className="block w-full rounded-2xl border border-espresso/10 bg-linen p-4"/>{message && <p className="mt-4 font-bold text-gold">{message}</p>}<button disabled={!preview.length} onClick={()=>{addImportedProducts(preview); setMessage('Imported into local dev database.')}} className="mt-4 rounded-2xl bg-espresso px-5 py-3 font-black text-white disabled:opacity-40">Import preview</button></div>
    <div className="mt-5 grid gap-3 md:grid-cols-2 xl:grid-cols-3">{preview.slice(0,12).map(p=><div key={p.id} className="flex gap-3 rounded-3xl bg-white p-4 shadow-soft">{p.images?.[0] ? <img src={p.images[0]} alt="" className="h-16 w-16 rounded-2xl object-cover bg-linen"/> : <div className="grid h-16 w-16 place-items-center rounded-2xl bg-linen text-xs text-cocoa">No img</div>}<div><p className="font-black text-espresso">{p.name}</p><p className="text-sm text-cocoa">{p.brand} • {p.sku || 'No SKU'}</p><p className="text-xs font-bold text-gold">{p.images?.length || 0} image(s)</p></div></div>)}</div>
  </Layout>
}
