import { FormEvent, useEffect, useRef, useState } from "react";
import { Link, Route, Routes, useLocation, useParams } from "react-router-dom";
import { BadgeCheck, Camera, Clock, FileText, GraduationCap, IdCard, Landmark, Laptop, MapPin, Menu, MessageCircle, Navigation, Phone, Printer, Train, X } from "lucide-react";
import { Cat, cats, PHONE, wa } from "./data";
import VoiceMessage from "./VoiceMessage";
import { serviceDocs } from "./docs";

type T = (en: string, hi: string) => string;
const btn = "inline-flex items-center justify-center gap-2 rounded-lg px-4 py-2.5 font-semibold text-white focus-visible:outline-3 focus-visible:outline-offset-2 ";
const address: [string, string] = ["Pethiya Tola, Durga Asthan, Sunday Bazar, Sakhmohan, Ward-11, Bihar", "पेथिया टोला, दुर्गा स्थान, संडे बाजार, साखमोहन, वार्ड-11, बिहार"];

function Enquiry({ t, service = "" }: { t: T; service?: string }) {
  const [sent, setSent] = useState("");
  const [error, setError] = useState("");
  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const get = (k: string) => String(f.get(k) ?? "").trim();
    const phone = get("phone").replace(/[\s-]/g, "").replace(/^(\+?91|0)(?=\d{10}$)/, "");
    if (!get("name") || !/^\d{10}$/.test(phone) || !get("service")) {
      setSent("");
      return setError(t("Enter your name, a 10-digit mobile number and a service.", "अपना नाम, 10 अंकों का मोबाइल नंबर और सेवा भरें।"));
    }
    const url = wa(`New enquiry\nName: ${get("name")}\nMobile: ${phone}\nService: ${get("service")}\nMessage: ${get("message") || "-"}`);
    setError(""); setSent(url);
    window.open(url, "_blank", "noopener");
  }
  return (
    <form onSubmit={submit} noValidate className="grid gap-3">
      <label>{t("Your name", "आपका नाम")}<input name="name" autoComplete="name" /></label>
      <label>{t("Mobile number", "मोबाइल नंबर")}<input name="phone" type="tel" inputMode="tel" autoComplete="tel" /></label>
      <label>{t("Service", "सेवा")}
        <select name="service" defaultValue={service}>
          <option value="">{t("Choose a service", "सेवा चुनें")}</option>
          {cats.flatMap(c => c.items).map(i => { const [en, hi] = i.split("|"); return <option key={en} value={en}>{t(en, hi)}</option>; })}
        </select>
      </label>
      <VoiceMessage t={t} />
      {error && <p role="alert" className="text-red-700">{error}</p>}
      <button className={btn + "bg-green-700"}><MessageCircle size={18} />{t("Send on WhatsApp", "WhatsApp पर भेजें")}</button>
      {sent && <p role="status" className="text-green-800">{t("Your message is ready. Press Send in WhatsApp to complete the enquiry.", "आपका संदेश तैयार है। पूछताछ पूरी करने के लिए WhatsApp में Send दबाएँ।")} <a className="underline" href={sent} target="_blank" rel="noreferrer">{t("Open WhatsApp again", "WhatsApp दोबारा खोलें")}</a></p>}
    </form>
  );
}

const chat = wa("Hello, I need help with a service");
const PLACE = "25.636306,85.992278";
const maps = `https://www.google.com/maps/search/?api=1&query=${PLACE}`;
const directions = `https://www.google.com/maps/dir/?api=1&destination=${PLACE}`;
const wrap = "mx-auto max-w-6xl px-4 py-12";
const h2 = "text-2xl font-extrabold sm:text-3xl";
const card = "rounded-2xl border border-blue-100 bg-white p-4 shadow-sm";
const icons = [[/Ticket/, Train], [/Photo(?!copy)|Scan/, Camera], [/Print|PDF|Typing/, Printer], [/PAN|Aadhaar|Voter|Licence|Passport/, IdCard], [/Admission|Exam|Scholar|Result|Answer|Type|True|Blank|Diagram/, GraduationCap], [/Certificate|Ration|PMAY|MGNREGA|Scheme/, Landmark]] as const;
const accent: Record<string, string> = { certificates: "#1d4ed8", identity: "#15803d", schemes: "#c2410c", education: "#0369a1", exam: "#b45309", printing: "#0f766e", online: "#4338ca" };
const popular = ["Caste Certificate", "PAN Card", "Online Form Filling", "OFSS Admission", "Railway Ticket Booking", "Printing and Photocopy"];
const ask = (name: string) => wa(`Hello, I want to enquire about: ${name}`);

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
  const [oen, ohi, oden, odhi] = open?.item.split("|") ?? [];
  return (
    <section id="services" className={wrap + " scroll-mt-16"}>
      <h2 className={h2}>{t("Our services", "हमारी सेवाएँ")}</h2>
      <div className="my-5 grid gap-3 sm:grid-cols-2">
        <input type="search" aria-label={t("Search services", "सेवा खोजें")} placeholder={t("Search services", "सेवा खोजें")} value={query} onChange={e => setQuery(e.target.value)} />
        {!id && <select aria-label={t("Category", "श्रेणी")} value={filter} onChange={e => setFilter(e.target.value)}>
          <option value="">{t("All categories", "सभी श्रेणियाँ")}</option>
          {cats.map(c => <option key={c.id} value={c.id}>{t(c.en, c.hi)}</option>)}
        </select>}
      </div>
      {!shown.length && <p>{t("No matching service. Try another word or ask us on WhatsApp.", "कोई सेवा नहीं मिली। दूसरा शब्द खोजें या WhatsApp पर पूछें।")}</p>}
      {shown.map(c => (
        <div key={c.id} className="mt-8">
          <h3 className="mb-3 border-l-4 pl-3 text-xl font-extrabold" style={{ borderColor: accent[c.id], color: accent[c.id] }}>{t(c.en, c.hi)}</h3>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {c.items.map(i => {
              const [en, hi, den, dhi] = i.split("|");
              const Icon = icons.find(([r]) => r.test(en))?.[1] ?? FileText;
              return (
                <article key={en} style={{ borderTopColor: accent[c.id] }} className={card + " group flex flex-col border-t-4 transition hover:-translate-y-1 hover:shadow-xl"}>
                  <span aria-hidden className="mb-3 grid size-12 place-items-center rounded-xl text-white transition group-hover:scale-110" style={{ background: accent[c.id] }}><Icon /></span>
                  <h4 className="text-lg font-semibold leading-snug">{t(en, hi)}</h4>
                  <p className="mb-3 grow text-slate-600">{t(den, dhi)}</p>
                  <div className="flex gap-2"><button className={btn + "grow bg-blue-700 hover:bg-blue-800"} aria-label={`${t("Enquire now", "पूछताछ करें")}: ${t(en, hi)}`} onClick={() => setOpen({ item: i, cat: c })}>{t("Enquire now", "पूछताछ करें")}</button><a className={btn + "bg-green-700 hover:bg-green-800"} aria-label={`WhatsApp: ${t(en, hi)}`} href={ask(en)} target="_blank" rel="noreferrer"><MessageCircle size={18} /></a></div>
                
                </article>);
            })}
          </div>
        </div>))}
      {open && (
        <dialog ref={dialog} onClose={() => setOpen(null)}>
          <button className="float-right underline" onClick={() => dialog.current?.close()}>{t("Close", "बंद करें")}</button>
          <h3 className="text-2xl font-extrabold">{t(oen, ohi)}</h3>
          <p>{t(oden, odhi)}</p>
          <a className={btn + "my-3 w-full bg-green-700"} href={ask(oen)} target="_blank" rel="noreferrer"><MessageCircle size={18} />{t("Quick WhatsApp enquiry", "तुरंत WhatsApp पूछताछ")}</a>
          {open.cat.id !== "exam" && oen !== "Passport Size Photo" && (serviceDocs[oen] ? <>
            <h4 className="font-semibold">{t("Documents usually needed", "आमतौर पर ज़रूरी दस्तावेज़")}</h4>
            <ul className="list-disc pl-5">{serviceDocs[oen].map(d => <li key={d[0]}>{t(...d)}</li>)}</ul>
            <p className="mb-3 text-sm">{t("Please confirm the exact list with us before visiting.", "आने से पहले सही सूची हमसे पूछ लें।")}</p>
          </> : <p className="mb-3 font-semibold">{t("Contact us to confirm required documents.", "ज़रूरी दस्तावेज़ जानने के लिए हमसे संपर्क करें।")}</p>)}
          <Enquiry t={t} service={oen} />
        </dialog>)}
    </section>
  );
}

function Contact({ t }: { t: T }) {
  return (
    <section className={wrap + " grid gap-8 md:grid-cols-2"}>
      <div className="space-y-3">
        <h2 className={h2}>{t("Contact and location", "संपर्क और पता")}</h2>
        <p className="flex gap-3 rounded-2xl border border-sky-200 bg-sky-50 p-4"><MapPin className="shrink-0 text-blue-700" />{t(...address)}</p>
        <p className="flex gap-3 rounded-2xl border border-orange-200 bg-orange-50 p-4 font-semibold"><Clock className="shrink-0 text-orange-700" />{t("Open 10:00 AM to 8:30 PM", "सुबह 10:00 से रात 8:30 बजे तक")}</p>
        <div className="flex flex-wrap gap-2">
          <a className={btn + "bg-blue-700"} href={`tel:+91${PHONE}`}><Phone size={18} />{PHONE}</a>
          <a className={btn + "bg-green-700"} href={chat} target="_blank" rel="noreferrer">WhatsApp</a>
          <a className={btn + "bg-blue-700"} href={maps} target="_blank" rel="noreferrer"><MapPin size={18} />Google Maps</a>
          <a className={btn + "bg-orange-700"} href={directions} target="_blank" rel="noreferrer"><Navigation size={18} />{t("Directions", "रास्ता देखें")}</a>
        </div>
        <div className="relative">
          <iframe title="Map" loading="lazy" tabIndex={-1} className="block h-64 w-full rounded-2xl border-4 border-white shadow-lg" src={`https://www.google.com/maps?q=${PLACE}&output=embed`} />
          <a className="absolute inset-0 rounded-2xl focus-visible:outline-3" aria-label={t("Open location in Google Maps", "Google Maps में लोकेशन खोलें")} href={maps} target="_blank" rel="noreferrer" />
        </div>
      </div>
      <div className={card}><Enquiry t={t} /></div>
    </section>
  );
}

function About({ t }: { t: T }) {
  const why = [["Friendly customer assistance", "मददगार ग्राहक सहायता"], ["Convenient digital services", "सुविधाजनक डिजिटल सेवाएँ"], ["Multiple online services under one roof", "एक ही जगह कई ऑनलाइन सेवाएँ"], ["Helpful application support", "आवेदन में पूरा सहयोग"]] as const;
  const steps = [["Choose a service and ask us.", "सेवा चुनें और हमसे पूछें।"], ["Bring the documents we confirm.", "बताए गए दस्तावेज़ लाएँ।"], ["We help you fill and submit the form.", "हम फॉर्म भरने और जमा करने में मदद करते हैं।"], ["Keep your receipt and check the status.", "रसीद रखें और स्थिति जाँचें।"]] as const;
  const faq = [
    ["Is this a government website?", "क्या यह सरकारी वेबसाइट है?", "No. Avinash Cyber Cafe Online is a private digital service center that assists customers with online services and applications.", "नहीं। अविनाश साइबर कैफे ऑनलाइन एक निजी डिजिटल सेवा केंद्र है, जो ग्राहकों को ऑनलाइन सेवाओं और आवेदनों में मदद करता है।"],
    ["Is approval guaranteed?", "क्या मंज़ूरी की गारंटी है?", "No. Approval depends on the concerned department and its rules. We assist with the application process but cannot guarantee approval.", "नहीं। मंज़ूरी संबंधित विभाग और उसके नियमों पर निर्भर है। हम आवेदन प्रक्रिया में मदद करते हैं, पर मंज़ूरी की गारंटी नहीं दे सकते।"],
    ["What should I bring?", "क्या साथ लाना है?", "Please contact us before visiting so we can confirm the documents required for your selected service.", "आने से पहले हमसे संपर्क करें, ताकि हम आपकी चुनी हुई सेवा के ज़रूरी दस्तावेज़ बता सकें।"]];
  return (<>
    <section className={wrap}>
      <h2 className={h2}>{t("About Our Cyber Cafe", "हमारे साइबर कैफे के बारे में")}</h2>
      <p className="mt-2 max-w-2xl text-lg">{t("Avinash Cyber Cafe Online is a digital service center in Sakhmohan, Bihar, providing online form filling, government certificate assistance, student services, printing, photography, and digital support.", "अविनाश साइबर कैफे ऑनलाइन साखमोहन, बिहार का डिजिटल सेवा केंद्र है, जहाँ ऑनलाइन फॉर्म, प्रमाण पत्र सहायता, छात्र सेवाएँ, प्रिंटिंग, फोटोग्राफी और डिजिटल सहायता की सुविधा है।")}</p>
      <h3 className="mt-8 mb-3 text-xl font-extrabold">{t("Why Choose Avinash Cyber Cafe?", "अविनाश साइबर कैफे क्यों चुनें?")}</h3>
      <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">{why.map(w => <li key={w[0]} className={card + " flex items-center gap-3 font-semibold"}><span aria-hidden className="grid size-11 shrink-0 place-items-center rounded-xl bg-green-50 text-green-700"><BadgeCheck /></span>{t(w[0], w[1])}</li>)}</ul>
      <h3 className="mt-8 mb-3 text-xl font-extrabold">{t("How Our Service Works", "हमारी सेवा कैसे काम करती है")}</h3>
      <ol className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">{steps.map((v, n) => <li key={v[0]} className={card + " flex items-start gap-3 border-t-4 !border-t-green-700"}><b aria-hidden className="grid size-9 shrink-0 place-items-center rounded-full bg-green-700 text-white">{n + 1}</b><span className="pt-1">{t(v[0], v[1])}</span></li>)}</ol>
    </section>
    <section className="mx-auto max-w-3xl px-4 pb-12">
      <h2 className={h2}>{t("Frequently asked questions", "अक्सर पूछे जाने वाले सवाल")}</h2>
      {faq.map(([q, qh, a, ah]) => <details key={q} className={card + " mt-3"}><summary className="cursor-pointer font-semibold">{t(q, qh)}</summary><p className="mt-2">{t(a, ah)}</p></details>)}
    </section>
  </>);
}

function Home({ t }: { t: T }) {
  const all = cats.flatMap(c => c.items);
  return (<>
    <section className="relative overflow-hidden bg-gradient-to-br from-blue-800 via-sky-700 to-green-700 px-4 py-12 text-white sm:py-16">
      <div aria-hidden className="absolute -top-20 -right-16 size-72 rounded-full bg-orange-400/25 blur-2xl" />
      <div aria-hidden className="absolute -bottom-24 -left-16 size-72 rounded-full bg-sky-300/25 blur-2xl" />
      <div className="relative mx-auto grid max-w-6xl items-center gap-10 md:grid-cols-[3fr_2fr]">
        <div>
          <p className="inline-block rounded-full bg-white/15 px-4 py-1 font-semibold">{t("Welcome to Avinash Cyber Cafe Online", "अविनाश साइबर कैफे ऑनलाइन में आपका स्वागत है")}</p>
          <h1 className="my-3 text-4xl font-extrabold sm:text-5xl">{t("Your Trusted Digital Service Center", "आपका भरोसेमंद डिजिटल सेवा केंद्र")}</h1>
          <p className="max-w-xl text-lg text-blue-100">{t("Your one-stop destination for online forms, government services, certificates, education applications, printing, and digital assistance.", "ऑनलाइन फॉर्म, सरकारी सेवाएँ, प्रमाण पत्र, शिक्षा आवेदन, प्रिंटिंग और डिजिटल सहायता के लिए एक ही जगह।")}</p>
          <p className="mt-4 text-xl font-semibold text-amber-200">{t("Your Digital Journey, Our Helping Hand!", "आपका डिजिटल सफ़र, हमारा साथ!")}</p>
          <div className="my-6 flex flex-col gap-3 sm:flex-row">
            <button className={btn + "bg-orange-700 hover:bg-orange-800 shadow-lg"} onClick={() => document.getElementById("services")?.scrollIntoView()}>{t("Explore Our Services", "हमारी सेवाएँ देखें")}</button>
            <a className={btn + "bg-green-600"} href={chat} target="_blank" rel="noreferrer"><MessageCircle size={18} />{t("Contact on WhatsApp", "WhatsApp पर संपर्क करें")}</a>
          </div>
          <ul className="flex flex-wrap gap-4 text-sm">{([["Fast Service", "तेज़ सेवा"], ["Reliable Assistance", "भरोसेमंद सहायता"], ["Multiple Online Services", "अनेक ऑनलाइन सेवाएँ"]] as const).map(x => <li key={x[0]} className="flex items-center gap-1"><BadgeCheck size={18} className="text-amber-200" />{t(x[0], x[1])}</li>)}</ul>
        </div>
        <div aria-hidden className="grid grid-cols-2 gap-4 rounded-3xl border border-white/30 bg-white/15 p-4">
          {[[Laptop, "Online forms", "ऑनलाइन फॉर्म"], [Landmark, "Certificates", "प्रमाण पत्र"], [Printer, "Printing", "प्रिंटिंग"], [GraduationCap, "Admissions", "नामांकन"]].map(([Icon, en, hi], n) => { const I = Icon as typeof Laptop; return <div key={en as string} className="rounded-2xl bg-white p-4 text-center shadow-lg motion-safe:hover:-translate-y-1 transition font-semibold text-blue-950"><I size={44} strokeWidth={1.4} className={"float mx-auto mb-2 " + ["text-blue-700", "text-green-700", "text-orange-600", "text-sky-600"][n]} />{t(en as string, hi as string)}</div>; })}
        </div>
      </div>
    </section>
    <section className="mx-auto max-w-6xl px-4 pt-10">
      <div aria-hidden className="mb-4 h-1 w-24 rounded-full bg-gradient-to-r from-blue-700 via-green-600 to-orange-500" />
      <h2 className={h2}>{t("Popular services", "लोकप्रिय सेवाएँ")}</h2>
      <div className="mt-4 flex flex-wrap gap-2">{popular.map(n => <a key={n} className="rounded-full border border-green-700 bg-white px-4 py-2 font-semibold hover:bg-green-50" href={ask(n)} target="_blank" rel="noreferrer">{t(n, all.find(i => i.startsWith(n + "|"))!.split("|")[1])}</a>)}</div>
    </section>
    <Services t={t} />
    <About t={t} />
    <Contact t={t} />
  </>);
}

export default function App() {
  const [hindi, setHindi] = useState(false);
  const [menu, setMenu] = useState(false);
  const { pathname } = useLocation();
  const t: T = (en, hi) => (hindi ? hi : en);
  useEffect(() => { setMenu(false); window.scrollTo(0, 0); }, [pathname]);
  useEffect(() => { document.documentElement.lang = hindi ? "hi" : "en"; }, [hindi]);
  const links = [["/", "Home", "होम"], ["/services", "Our Services", "हमारी सेवाएँ"], ["/about", "About Us", "हमारे बारे में"], ["/contact", "Contact", "संपर्क"]];
  const nav = links.map(([to, en, hi]) => <Link key={to} to={to} onClick={() => setMenu(false)} aria-current={pathname === to ? "page" : undefined} className="py-2 font-semibold hover:text-green-700 aria-[current=page]:text-green-700">{t(en, hi)}</Link>);
  return (<>
    <header className="sticky top-0 z-10 border-b border-blue-100 bg-white">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-2 px-4 py-2">
        <Link to="/" className="flex items-center gap-2 text-lg font-extrabold leading-tight"><img src="/favicon.svg" alt="Avinash Cyber Cafe logo" className="size-9" /><span>{t("Avinash Cyber Cafe", "अविनाश साइबर कैफे")}</span></Link>
        <nav className="hidden gap-6 lg:flex">{nav}</nav>
        <div className="flex shrink-0 items-center gap-2">
          <button className="rounded-lg border border-blue-200 px-3 py-2" onClick={() => setHindi(!hindi)}>{hindi ? "EN" : "हिन्दी"}</button>
          <a className={btn + "!hidden bg-green-700 sm:!inline-flex"} href={chat} target="_blank" rel="noreferrer">WhatsApp</a>
          <button className="p-2 lg:hidden" aria-label="Menu" aria-expanded={menu} onClick={() => setMenu(!menu)}>{menu ? <X /> : <Menu />}</button>
        </div>
      </div>
      <nav className={"grid overflow-hidden px-4 transition-all lg:hidden " + (menu ? "max-h-60 pb-3" : "invisible max-h-0")}>{nav}</nav>
    </header>
    <main key={pathname}>
      <Routes>
        <Route path="/services" element={<Services t={t} />} />
        <Route path="/services/:id" element={<Services t={t} />} />
        <Route path="/about" element={<><About t={t} /><Contact t={t} /></>} />
        <Route path="/contact" element={<Contact t={t} />} />
        <Route path="*" element={<Home t={t} />} />
      </Routes>
    </main>
    <footer className="bg-blue-950 px-4 pt-10 pb-24 text-blue-100">
      <div className="relative mx-auto mb-10 max-w-6xl overflow-hidden rounded-3xl bg-gradient-to-r from-sky-100 to-green-100 px-5 py-8 text-center text-blue-950">
        <div aria-hidden className="absolute -top-10 -left-10 size-32 rounded-full bg-orange-300/40" />
        <blockquote className="relative mx-auto max-w-2xl text-2xl font-extrabold">{t("Every Big Achievement Starts with One Small Step. We Are Here to Help You Take Yours!", "हर बड़ी उपलब्धि एक छोटे कदम से शुरू होती है। वह कदम बढ़ाने में हम आपके साथ हैं!")}</blockquote>
        <p className="relative mt-3">{t("Thank you for trusting Avinash Cyber Cafe Online. Together, let's make your digital journey easier, faster, and brighter.", "अविनाश साइबर कैफे ऑनलाइन पर भरोसा करने के लिए धन्यवाद। आइए, आपके डिजिटल सफ़र को आसान, तेज़ और उज्ज्वल बनाएँ।")}</p>
      </div>
      <div className="mx-auto grid max-w-6xl gap-8 sm:grid-cols-2 lg:grid-cols-4">
        <div><h2 className="text-xl font-extrabold text-white">Avinash Cyber Cafe Online</h2><p>{t("Online forms, printing and digital assistance near you.", "आपके पास ऑनलाइन फॉर्म, प्रिंटिंग और डिजिटल सहायता।")}</p></div>
        <div className="grid content-start gap-1"><b className="text-white">{t("Quick links", "त्वरित लिंक")}</b>{links.map(([to, en, hi]) => <Link key={to} to={to}>{t(en, hi)}</Link>)}</div>
        <div className="grid content-start gap-1"><b className="text-white">{t("Popular services", "लोकप्रिय सेवाएँ")}</b>{cats.filter(c => c.id !== "exam").slice(0, 5).map(c => <Link key={c.id} to={`/services/${c.id}`}>{t(c.en, c.hi)}</Link>)}</div>
        <address className="grid content-start gap-1 not-italic"><span>{t(...address)}</span><a href={`tel:+91${PHONE}`}>{PHONE}</a><a href={chat} target="_blank" rel="noreferrer">WhatsApp</a><span>10:00 AM – 8:30 PM</span><a className="underline" href={directions} target="_blank" rel="noreferrer">{t("Get directions", "रास्ता देखें")}</a></address>
      </div>
      <p className="mx-auto mt-8 max-w-6xl border-t border-white/20 pt-4 text-sm">© 2026 Avinash Cyber Cafe Online. All rights reserved. {t("A private service center, not a government website. Approval of applications is not guaranteed.", "निजी सेवा केंद्र, सरकारी वेबसाइट नहीं। आवेदन की मंज़ूरी की गारंटी नहीं है।")}</p>
      <div className="mx-auto mt-4 max-w-6xl border-t border-white/10 pt-4 text-center text-xs text-blue-300">
        <p>Website Designed &amp; Developed by Avinash Friend</p>
        <p>Web Design &amp; Development · Powered by Modern Web Technology</p>
      </div>
    </footer>
    <div className="fixed right-4 bottom-4 z-10 flex flex-col gap-2">
      <a aria-label="Call" className={btn + "!rounded-full !p-3.5 bg-blue-900 shadow-lg sm:!hidden"} href={`tel:+91${PHONE}`}><Phone /></a>
      <a aria-label="WhatsApp" className={btn + "!rounded-full !p-3.5 bg-green-600 shadow-lg"} href={chat} target="_blank" rel="noreferrer"><MessageCircle /></a>
    </div>
  </>);
}
