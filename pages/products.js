import { useMemo, useRef, useState, useEffect } from 'react';
import Layout from '@/components/Layout';
import { useApp } from '@/lib/AppContext';
import { Camera, Search, Sparkles, X, Image as ImageIcon, MapPin, Tag, DollarSign, Boxes, Eye } from 'lucide-react';

function normalizeImageUrl(url) {
  if (!url) return '';
  const clean = String(url).trim();
  if (!clean) return '';
  if (clean.startsWith('//')) return `https:${clean}`;
  if (clean.startsWith('http://') || clean.startsWith('https://')) return clean;
  if (clean.includes('~mv2') || clean.startsWith('3ade')) return `https://static.wixstatic.com/media/${clean}`;
  return clean;
}

function getImages(product) {
  const raw = Array.isArray(product.images) ? product.images : product.images ? [product.images] : [];
  const parts = raw.flatMap(item => String(item || '').split(';'));
  const normalized = parts.map(normalizeImageUrl).filter(Boolean);
  return [...new Set(normalized)];
}

export default function Products() {
  const { products } = useApp();
  const [query, setQuery] = useState('');
  const [cameraOpen, setCameraOpen] = useState(false);
  const [matches, setMatches] = useState([]);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const videoRef = useRef(null);
  const streamRef = useRef(null);

  const filtered = useMemo(() => {
    const q = query.toLowerCase().trim();
    const list = !q ? products : products.filter(p => [p.name,p.brand,p.sku,p.styleNumber,p.color,p.category,p.description].join(' ').toLowerCase().includes(q));
    return list.slice(0, 80);
  }, [products, query]);

  useEffect(() => {
    async function startCamera() {
      if (!cameraOpen || !navigator.mediaDevices) return;
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' }, audio: false });
        streamRef.current = stream;
        if (videoRef.current) videoRef.current.srcObject = stream;
      } catch (e) { console.error(e); }
    }
    startCamera();
    return () => { if (streamRef.current) streamRef.current.getTracks().forEach(t=>t.stop()); };
  }, [cameraOpen]);

  function scan() {
    const preferred = products.filter(p => getImages(p).length > 0);
    const source = preferred.length ? preferred : products;
    const top = [...source].sort(() => Math.random() - .5).slice(0, 3).map((p, i) => ({ ...p, confidence: [94, 82, 71][i] }));
    setMatches(top);
  }

  return <Layout title="Product Finder" subtitle="Search your internal product database or scan with the camera prototype.">
    <div className="mb-6 overflow-hidden rounded-[34px] border border-white/80 bg-gradient-to-br from-white via-cream to-goldSoft/40 p-5 shadow-glow md:p-7">
      <div className="grid gap-5 lg:grid-cols-[1.1fr_.9fr] lg:items-center">
        <div>
          <div className="mb-3 inline-flex rounded-full bg-white px-4 py-2 text-xs font-black uppercase tracking-wide text-cocoa shadow-soft">Imported catalog • {products.length} products</div>
          <h2 className="text-3xl font-black tracking-tight text-espresso md:text-4xl">Find boots faster with photos, style details, and store visibility.</h2>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-cocoa md:text-base">Click any product card to open a full detail view with images. The scanner is still mock AI, but the layout is ready for image matching later.</p>
        </div>
        <div className="grid grid-cols-3 gap-3 text-center">
          <MiniStat label="With images" value={products.filter(p=>getImages(p).length).length}/>
          <MiniStat label="Brands" value={new Set(products.map(p=>p.brand).filter(Boolean)).size}/>
          <MiniStat label="Stores" value="2"/>
        </div>
      </div>
    </div>

    <div className="grid gap-6 xl:grid-cols-[.95fr_1.05fr]">
      <section className="rounded-[32px] border border-white/80 bg-white p-5 shadow-soft">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <div><h2 className="text-xl font-black text-espresso">Live scan prototype</h2><p className="text-sm text-cocoa">Mock AI now; ready for CLIP/OpenAI embeddings later.</p></div>
          <button onClick={()=>setCameraOpen(!cameraOpen)} className="rounded-2xl bg-espresso px-4 py-2 text-sm font-bold text-white shadow-soft"><Camera className="inline" size={16}/> {cameraOpen ? 'Stop' : 'Open'} camera</button>
        </div>
        <div className="aspect-[4/3] overflow-hidden rounded-[28px] border border-espresso/10 bg-linen">
          {cameraOpen ? <video ref={videoRef} autoPlay playsInline className="h-full w-full object-cover"/> : <div className="grid h-full place-items-center text-center text-cocoa"><div><Camera className="mx-auto mb-3"/><p>Camera preview appears here.</p></div></div>}
        </div>
        <button onClick={scan} className="mt-4 w-full rounded-2xl bg-gold px-5 py-3 font-black text-white shadow-soft transition hover:-translate-y-0.5"><Sparkles className="inline" size={18}/> Scan product</button>
        {matches.length > 0 && <div className="mt-5 space-y-3"><h3 className="font-black text-espresso">Possible matches</h3>{matches.map(p => <ProductCard key={p.id} product={p} showConfidence onOpen={setSelectedProduct} />)}</div>}
      </section>

      <section className="rounded-[32px] border border-white/80 bg-white p-5 shadow-soft">
        <div className="flex items-center justify-between gap-3">
          <div>
            <h2 className="text-xl font-black text-espresso">Catalog search</h2>
            <p className="text-sm text-cocoa">Search by name, brand, SKU, style, color, collection, or description.</p>
          </div>
        </div>
        <div className="mt-4 flex items-center gap-2 rounded-2xl border border-espresso/10 bg-linen px-4 py-3 shadow-inner"><Search size={18} className="text-cocoa"/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search style, SKU, brand, color, model..." className="w-full bg-transparent outline-none"/></div>
        <div className="mt-5 grid max-h-[760px] gap-3 overflow-auto pr-1 no-scrollbar md:grid-cols-2">{filtered.map(p => <ProductCard key={p.id} product={p} onOpen={setSelectedProduct} />)}</div>
      </section>
    </div>
    {selectedProduct && <ProductModal product={selectedProduct} onClose={()=>setSelectedProduct(null)} />}
  </Layout>
}

function MiniStat({ label, value }) {
  return <div className="rounded-[24px] bg-white/80 p-4 shadow-soft"><p className="text-2xl font-black text-espresso">{value}</p><p className="text-xs font-bold uppercase tracking-wide text-cocoa">{label}</p></div>
}

function ProductCard({ product, showConfidence, onOpen }) {
  const images = getImages(product);
  const img = images[0];
  return <button onClick={()=>onOpen(product)} className="group flex w-full gap-4 rounded-[24px] border border-espresso/10 bg-cream/50 p-3 text-left shadow-sm transition hover:-translate-y-0.5 hover:bg-white hover:shadow-soft">
    <div className="grid h-24 w-24 shrink-0 place-items-center overflow-hidden rounded-2xl bg-linen">
      {img ? <img src={img} alt={product.name || 'Product'} className="h-full w-full object-cover transition group-hover:scale-105" onError={e=>{e.currentTarget.style.display='none'}}/> : <ImageIcon className="text-cocoa" />}
    </div>
    <div className="min-w-0 flex-1 py-1">
      <div className="flex items-start justify-between gap-3"><h4 className="line-clamp-2 font-black leading-5 text-espresso">{product.name}</h4>{showConfidence && <span className="shrink-0 rounded-full bg-goldSoft px-3 py-1 text-sm font-black text-espresso">{product.confidence}%</span>}</div>
      <p className="mt-1 text-sm text-cocoa">{product.brand || 'Unknown brand'} • SKU {product.sku || product.styleNumber || '—'}</p>
      <p className="mt-1 text-xs text-cocoa">Stores: {product.storeAvailability?.join(', ') || '—'}</p>
      <p className="mt-2 inline-flex items-center gap-1 text-xs font-black text-gold"><Eye size={13}/> View details</p>
    </div>
  </button>
}

function ProductModal({ product, onClose }) {
  const images = getImages(product);
  const [active, setActive] = useState(0);
  const activeImg = images[active];
  return <div className="fixed inset-0 z-50 overflow-auto bg-espresso/40 p-3 backdrop-blur-sm md:p-8">
    <div className="mx-auto max-w-5xl overflow-hidden rounded-[34px] bg-cream shadow-glow">
      <div className="flex items-center justify-between border-b border-espresso/10 bg-white px-5 py-4">
        <div><p className="text-xs font-black uppercase tracking-wide text-gold">Product detail</p><h3 className="text-xl font-black text-espresso">{product.name}</h3></div>
        <button onClick={onClose} className="rounded-full bg-linen p-2 text-espresso"><X size={20}/></button>
      </div>
      <div className="grid gap-6 p-5 lg:grid-cols-[1.05fr_.95fr]">
        <div>
          <div className="grid aspect-square place-items-center overflow-hidden rounded-[30px] border border-espresso/10 bg-white shadow-soft">
            {activeImg ? <img src={activeImg} alt={product.name} className="h-full w-full object-contain p-3"/> : <div className="text-center text-cocoa"><ImageIcon className="mx-auto mb-3"/><p>No product image found in this CSV row.</p></div>}
          </div>
          {images.length > 1 && <div className="mt-3 flex gap-3 overflow-auto pb-2 no-scrollbar">{images.map((img,i)=><button key={img} onClick={()=>setActive(i)} className={`h-20 w-20 shrink-0 overflow-hidden rounded-2xl border ${active===i?'border-gold ring-4 ring-gold/20':'border-espresso/10'}`}><img src={img} alt="" className="h-full w-full object-cover"/></button>)}</div>}
        </div>
        <div className="space-y-4">
          <Info icon={Tag} label="Brand" value={product.brand || 'Unknown'} />
          <Info icon={Boxes} label="SKU / Style" value={product.sku || product.styleNumber || 'Not listed'} />
          <Info icon={DollarSign} label="Price" value={product.price ? `$${product.price}` : 'Not listed'} />
          <Info icon={MapPin} label="Store availability" value={product.storeAvailability?.join(', ') || 'Not assigned'} />
          <div className="rounded-[24px] bg-white p-4 shadow-soft"><p className="mb-2 text-sm font-black uppercase tracking-wide text-cocoa">Description</p><div className="prose prose-sm max-w-none text-cocoa" dangerouslySetInnerHTML={{__html: product.description || '<p>No description listed.</p>'}} /></div>
        </div>
      </div>
    </div>
  </div>
}

function Info({ icon: Icon, label, value }) {
  return <div className="flex gap-3 rounded-[24px] bg-white p-4 shadow-soft"><div className="grid h-10 w-10 place-items-center rounded-2xl bg-goldSoft text-espresso"><Icon size={18}/></div><div><p className="text-xs font-black uppercase tracking-wide text-cocoa">{label}</p><p className="font-black text-espresso">{value}</p></div></div>
}
