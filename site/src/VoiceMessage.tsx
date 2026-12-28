import { useEffect, useId, useRef, useState } from "react";
import { Mic, Square } from "lucide-react";

type T = (en: string, hi: string) => string;

// Message field with voice typing (Web Speech API). The textarea stays a normal, editable form field.
export default function VoiceMessage({ t }: { t: T }) {
  const id = useId();
  const pageLang = t("en-IN", "hi-IN");
  const [lang, setLang] = useState(pageLang);
  const [listening, setListening] = useState(false);
  const [error, setError] = useState<[string, string] | null>(null);
  const box = useRef<HTMLTextAreaElement>(null);
  const rec = useRef<any>(null);

  function cancel() {
    const r = rec.current;
    rec.current = null;
    if (r) { r.onresult = r.onerror = r.onend = null; r.abort(); }
    setListening(false);
  }

  // Follow the page language, and release the microphone when the form closes.
  useEffect(() => { setLang(pageLang); setError(null); return cancel; }, [pageLang]);

  // Stop listening when the form is submitted, so late speech cannot change a sent message.
  useEffect(() => {
    const form = box.current?.form;
    form?.addEventListener("submit", cancel);
    return () => form?.removeEventListener("submit", cancel);
  }, []);

  const failed: [string, string] = ["Voice input failed. Please try again or type your message.", "आवाज़ से लिखना नहीं हो पाया। दोबारा कोशिश करें या संदेश टाइप करें।"];
  const denied: [string, string] = ["Microphone is blocked. Allow microphone access in your browser settings, or type your message.", "माइक्रोफ़ोन बंद है। ब्राउज़र सेटिंग में माइक की अनुमति दें, या संदेश टाइप करें।"];
  const errors: Record<string, [string, string]> = {
    "not-allowed": denied,
    "service-not-allowed": denied,
    "no-speech": ["No speech heard. Tap the microphone and try again.", "कोई आवाज़ नहीं सुनाई दी। माइक दबाकर दोबारा बोलें।"],
    "audio-capture": ["No microphone found on this device.", "इस डिवाइस पर माइक्रोफ़ोन नहीं मिला।"],
    "network": ["Voice recognition needs an internet connection. Please check it and try again.", "आवाज़ पहचान के लिए इंटरनेट चाहिए। जाँचकर दोबारा कोशिश करें।"],
    "language-not-supported": ["This voice language is not supported on your browser.", "यह भाषा आपके ब्राउज़र में उपलब्ध नहीं है।"],
  };

  function toggle() {
    if (listening) return rec.current?.stop(); // stop() still delivers what was already said
    const w = window as any;
    const Recognition = w.SpeechRecognition || w.webkitSpeechRecognition;
    if (!Recognition) return setError(["Voice input is not supported in this browser. Please use Chrome or type your message.", "इस ब्राउज़र में आवाज़ से लिखना उपलब्ध नहीं है। Chrome इस्तेमाल करें या संदेश टाइप करें।"]);
    cancel();
    setError(null);
    const r = new Recognition();
    r.lang = lang;
    r.continuous = false;
    r.interimResults = false;
    r.onresult = (e: any) => {
      const el = box.current;
      if (!el) return;
      let said = "";
      for (let i = e.resultIndex; i < e.results.length; i++) if (e.results[i].isFinal) said += e.results[i][0].transcript;
      // Add after the existing text, so typed words are never overwritten.
      if (said.trim()) el.value = [el.value.trimEnd(), said.trim()].filter(Boolean).join(" ");
    };
    r.onerror = (e: any) => { if (e.error !== "aborted") setError(errors[e.error] ?? failed); };
    r.onend = () => { rec.current = null; setListening(false); };
    try { r.start(); rec.current = r; setListening(true); } catch { setError(failed); }
  }

  return (
    <div>
      <label htmlFor={id}>{t("Message (optional)", "संदेश (वैकल्पिक)")}</label>
      <div className="flex items-start gap-2">
        <textarea ref={box} id={id} name="message" rows={2} className="min-w-0" />
        <button type="button" onClick={toggle} aria-pressed={listening}
          aria-label={listening ? t("Stop listening", "सुनना बंद करें") : t("Speak your message", "बोलकर संदेश लिखें")}
          className={"grid size-11 shrink-0 place-items-center rounded-lg text-white focus-visible:outline-3 focus-visible:outline-offset-2 " + (listening ? "bg-red-700" : "bg-blue-700 hover:bg-blue-800")}>
          {listening ? <Square size={18} /> : <Mic size={20} />}
        </button>
      </div>
      <label className="mt-1 flex items-center gap-2 text-sm">{t("Voice language", "बोलने की भाषा")}
        <select value={lang} disabled={listening} onChange={e => { setLang(e.target.value); setError(null); }} className="!w-auto !py-1">
          <option value="hi-IN">हिन्दी</option>
          <option value="en-IN">English</option>
        </select>
      </label>
      <p role="status" className="text-sm text-green-800">{listening && t("Listening… speak now.", "सुन रहे हैं… अब बोलिए।")}</p>
      {error && <p role="alert" className="text-sm text-red-700">{t(...error)}</p>}
    </div>
  );
}
