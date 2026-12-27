import { FormEvent, useEffect, useRef, useState } from "react";
import { Link, Route, Routes, useLocation, useParams } from "react-router-dom";
import { Clock, Globe, Laptop, MapPin, Menu, MessageCircle, Phone, Wifi } from "lucide-react";
import { Cat, cats, PHONE, wa } from "./data";

type T = (en: string, hi: string) => string;
const btn = "inline-flex items-center justify-center gap-2 rounded-lg px-4 py-2.5 font-semibold text-white focus-visible:outline-3 focus-visible:outline-offset-2 ";
const address: [string, string] = ["Pethiya Tola, Durga Asthan, Sunday Bazar, Sakhamohan, Ward-11, Bihar", "पेथिया टोला, दुर्गा स्थान, संडे बाजार, सखमोहन, वार्ड-11, बिहार"];

function Enquiry({ t, service = "" }: { t: T; service?: string }) {
  const [sent, setSent] = useState("");
  const [error, setError] = useState("");
  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const get = (k: string) => String(f.get(k) ?? "").trim();
    if (!get("name") || !/^[6-9]\d{9}$/.test(get("phone")) || !get("service")) {
      setSent("");
      return setError(t("Enter your name, a 10-digit mobile number and a service.", "अपना नाम, 10 अंकों का मोबाइल नंबर और सेवा भरें।"));
    }
    const url = wa(`New enquiry\nName: ${get("name")}\nMobile: ${get("phone")}\nService: ${get("service")}\nMessage: ${get("message") || "-"}`);
    setError(""); setSent(url);
    window.open(url, "_blank", "noopener");
  }
  return (
    <form onSubmit={submit} noValidate className="grid gap-3">
      <label>{t("Your name", "आपका नाम")}<input name="name" autoComplete="name" /></label>
      <label>{t("Mobile number", "मोबाइल नंबर")}<input name="phone" inputMode="numeric" maxLength={10} /></label>
      <label>{t("Service", "सेवा")}
        <select name="service" defaultValue={service}>
          <option value="">{t("Choose a service", "सेवा चुनें")}</option>
          {cats.flatMap(c => c.items).map(i => { const [en, hi] = i.split("|"); return <option key={en} value={en}>{t(en, hi)}</option>; })}
        </select>
      </label>
      <label>{t("Message (optional)", "संदेश (वैकल्पिक)")}<textarea name="message" rows={2} /></label>
      {error && <p role="alert" className="text-red-700">{error}</p>}
      <button className={btn + "bg-green-700"}><MessageCircle size={18} />{t("Send on WhatsApp", "WhatsApp पर भेजें")}</button>
      {sent && <p role="status" className="text-green-800">{t("Your message is ready. Press Send in WhatsApp to complete the enquiry.", "आपका संदेश तैयार है। पूछताछ पूरी करने के लिए WhatsApp में Send दबाएँ।")} <a className="underline" href={sent} target="_blank" rel="noreferrer">{t("Open WhatsApp again", "WhatsApp दोबारा खोलें")}</a></p>}
    </form>
  );
}

function Services({ t }: { t: T }) {
  const { id } = useParams();
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("");
  const [open, setOpen] = useState<{ item: string; cat: Cat } | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => { if (open) dialog.current?.showModal(); }, [open]);
  const active = id ?? filter;
  const shown = cats.filter(c => !active || c.id === active)
    .map(c => ({ ...c, items: c.items.filter(i => i.toLowerCase().includes(query.trim().toLowerCase())) }))
    .filter(c => c.items.length);
  return (
    <section id="services" className="mx-auto max-w-6xl px-4 py-8">
      <h2 className="text-3xl font-extrabold">{t("Our services", "हमारी सेवाएँ")}</h2>
      <div className="my-4 grid gap-3 sm:grid-cols-2">
        <input aria-label={t("Search services", "सेवा खोजें")} placeholder={t("Search services", "सेवा खोजें")} value={query} onChange={e => setQuery(e.target.value)} />
        {!id && <select aria-label={t("Category", "श्रेणी")} value={filter} onChange={e => setFilter(e.target.value)}>
          <option value="">{t("All categories", "सभी श्रेणियाँ")}</option>
          {cats.map(c => <option key={c.id} value={c.id}>{t(c.en, c.hi)}</option>)}
        </select>}
      </div>
      {!shown.length && <p>{t("No matching service. Try another word or ask us on WhatsApp.", "कोई सेवा नहीं मिली। दूसरा शब्द खोजें या WhatsApp पर पूछें।")}</p>}
      <div className="grid items-start gap-4 md:grid-cols-2 lg:grid-cols-3">
        {shown.map(c => (
          <article key={c.id} className="overflow-hidden rounded-xl border-2 bg-white" style={{ borderColor: c.color }}>
            <h3 className="px-4 py-2 text-center text-xl font-extrabold text-white" style={{ background: c.color }}>{t(c.en, c.hi)}</h3>
            <ul className="p-2">{c.items.map(i => (
              <li key={i}><button className="w-full rounded px-2 py-1.5 text-left font-semibold hover:bg-blue-50" onClick={() => setOpen({ item: i, cat: c })}>
                <span aria-hidden style={{ color: c.color }}>✔ </span>{t(i.split("|")[0], i.split("|")[1])}
              </button></li>))}
            </ul>
          </article>))}
      </div>
      {open && (
        <dialog ref={dialog} onClose={() => setOpen(null)}>
          <button className="float-right underline" onClick={() => dialog.current?.close()}>{t("Close", "बंद करें")}</button>
          <h3 className="text-2xl font-extrabold">{t(open.item.split("|")[0], open.item.split("|")[1])}</h3>
          <p>{t("We help you with this service at our shop. Send an enquiry to get started.", "हम दुकान पर इस सेवा में आपकी मदद करते हैं। शुरू करने के लिए पूछताछ भेजें।")}</p>
          <h4 className="mt-3 font-semibold">{t("Documents usually needed", "आमतौर पर ज़रूरी दस्तावेज़")}</h4>
          <ul className="list-disc pl-5">{open.cat.docs.map(d => <li key={d[0]}>{t(...d)}</li>)}</ul>
          <p className="mb-3 text-sm">{t("Please confirm the exact list with us before visiting.", "आने से पहले सही सूची हमसे पूछ लें।")}</p>
          <Enquiry t={t} service={open.item.split("|")[0]} />
        </dialog>)}
    </section>
  );
}

function Contact({ t }: { t: T }) {
  const q = encodeURIComponent(address[0]);
  return (
    <section className="mx-auto grid max-w-6xl gap-6 px-4 py-8 md:grid-cols-2">
      <div className="space-y-3">
        <h2 className="text-3xl font-extrabold">{t("Contact us", "संपर्क करें")}</h2>
        <p className="flex gap-2"><MapPin className="shrink-0" />{t(...address)}</p>
        <p className="flex gap-2"><Clock />{t("Open 10:00 AM to 8:30 PM", "सुबह 10:00 से रात 8:30 बजे तक")}</p>
        <div className="flex flex-wrap gap-2">
          <a className={btn + "bg-red-700"} href={`tel:+91${PHONE}`}><Phone size={18} />{PHONE}</a>
          <a className={btn + "bg-green-700"} href={wa("Hello, I need help with a service.")} target="_blank" rel="noreferrer">WhatsApp</a>
        </div>
        <iframe title="Map" loading="lazy" className="h-64 w-full rounded-xl" src={`https://www.google.com/maps?q=${q}&output=embed`} />
      </div>
      <Enquiry t={t} />
    </section>
  );
}

function Home({ t }: { t: T }) {
  return (<>
    <section className="bg-white px-4 py-10">
      <div className="mx-auto grid max-w-6xl items-center gap-6 md:grid-cols-[3fr_2fr]">
        <div className="text-center md:text-left">
          <p className="font-semibold text-red-700">{t("Fast • Reliable • Secure", "तेज • विश्वसनीय • सुरक्षित")}</p>
          <h1 className="text-5xl font-extrabold sm:text-6xl"><span className="block text-red-700">{t("Avinash", "अविनाश")}</span>{t("Cyber Cafe", "साइबर कैफे")}<span className="mx-auto mt-2 block w-fit rounded-full bg-red-700 px-6 text-3xl text-white md:mx-0">{t("Online", "ऑनलाइन")}</span></h1>
          <p className="my-4 text-2xl font-semibold">{t("Your Work... Our Service...", "आपका काम... हमारी सेवा...")}</p>
          <div className="flex flex-wrap justify-center gap-2 md:justify-start">
            <button className={btn + "bg-blue-800"} onClick={() => document.getElementById("services")?.scrollIntoView()}>{t("Explore online services", "ऑनलाइन सेवाएँ देखें")}</button>
            <a className={btn + "bg-green-700"} href={wa("Hello, I need help with a service.")} target="_blank" rel="noreferrer">{t("Contact us on WhatsApp", "WhatsApp पर संपर्क करें")}</a>
            <Link className={btn + "bg-orange-700"} to="/contact">{t("Apply for services", "सेवा के लिए आवेदन करें")}</Link>
          </div>
        </div>
        <div aria-hidden className="relative mx-auto text-blue-800">
          <Laptop size={260} strokeWidth={1} />
          <Globe size={80} className="absolute top-20 left-[90px]" />
          <Wifi size={70} className="absolute -top-2 right-0 text-green-700" />
        </div>
      </div>
    </section>
    <Services t={t} />
  </>);
}

export default function App() {
  const [hindi, setHindi] = useState(false);
  const [menu, setMenu] = useState(false);
  const { pathname } = useLocation();
  const t: T = (en, hi) => (hindi ? hi : en);
  useEffect(() => { setMenu(false); window.scrollTo(0, 0); }, [pathname]);
  useEffect(() => { document.documentElement.lang = hindi ? "hi" : "en"; }, [hindi]);
  const links = [["/", "Home", "होम"], ["/services", "All Services", "सभी सेवाएँ"],
    ...cats.filter(c => ["certificates", "identity", "education", "printing", "online"].includes(c.id)).map(c => [`/services/${c.id}`, c.en, c.hi]),
    ["/about", "About Us", "हमारे बारे में"], ["/contact", "Contact Us", "संपर्क करें"]];
  return (<>
    <header className="sticky top-0 z-10 bg-blue-950 text-white">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-2 px-4 py-2">
        <Link to="/" className="text-xl font-extrabold">{t("Avinash Cyber Cafe", "अविनाश साइबर कैफे")}</Link>
        <div className="flex gap-3">
          <button className="rounded border px-3" onClick={() => setHindi(!hindi)}>{hindi ? "English" : "हिन्दी"}</button>
          <button aria-label="Menu" aria-expanded={menu} onClick={() => setMenu(!menu)}><Menu /></button>
        </div>
      </div>
      {menu && <nav className="mx-auto grid max-w-6xl gap-1 px-4 pb-3 sm:grid-cols-3">{links.map(([to, en, hi]) => <Link key={to} to={to} className="py-1 hover:underline">{t(en, hi)}</Link>)}</nav>}
    </header>
    <main key={pathname}>
      <Routes>
        <Route path="/services" element={<Services t={t} />} />
        <Route path="/services/:id" element={<Services t={t} />} />
        <Route path="/contact" element={<Contact t={t} />} />
        <Route path="/about" element={<section className="mx-auto max-w-2xl px-4 py-10 text-lg"><h2 className="text-3xl font-extrabold">{t("About us", "हमारे बारे में")}</h2><p>{t("Avinash Cyber Cafe Online is a digital service centre in Sakhamohan, Bihar. We help local customers with online forms, identity card services, admissions, tickets, printing and photos.", "अविनाश साइबर कैफे ऑनलाइन सखमोहन, बिहार का डिजिटल सेवा केंद्र है। हम ऑनलाइन फॉर्म, पहचान पत्र, नामांकन, टिकट, प्रिंटिंग और फोटो में मदद करते हैं।")}</p></section>} />
        <Route path="*" element={<Home t={t} />} />
      </Routes>
    </main>
    <footer className="bg-blue-950 px-4 py-6 text-center text-white">
      <p>{t(...address)}</p>
      <p><a href={`tel:+91${PHONE}`} className="underline">{PHONE}</a>, 10:00 AM – 8:30 PM</p>
      <p className="mt-2 text-sm">{t("We are a private cyber cafe offering assistance, not a government website. Enquiries here are not government applications.", "हम सहायता देने वाला निजी साइबर कैफे हैं, सरकारी वेबसाइट नहीं। यहाँ की पूछताछ सरकारी आवेदन नहीं है।")}</p>
    </footer>
  </>);
}
