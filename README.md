# Avinash Cyber Cafe Online

Website for a private digital service center in Sakhmohan (साखमोहन), Bihar.
It is not a government website.

## Features
- English and Hindi
- Service list with search and categories
- Document checklist for each service
- Enquiry form that opens WhatsApp
- Voice typing (Hindi / English) in the Message field
- Google Maps location and directions

## Run on Ubuntu
Needs Node.js 18 or newer. Open a terminal in this folder:

    npm install
    npm run dev

Open the address shown in the terminal, usually http://localhost:5173

## Build for hosting

    npm run build

The finished website is in the `dist` folder. `netlify.toml` is set up for Netlify.

## Where to edit

| To change | File |
|---|---|
| Services, phone number | `src/data.ts` |
| Required documents | `src/docs.ts` |
| Address, hours, map location, page text | `src/App.tsx` (some text also in `index.html`) |
| Voice typing | `src/VoiceMessage.tsx` |

Opening hours also appear in `index.html`.

## Contact
- Address: Pethiya Tola, Durga Asthan, Sunday Bazar, Sakhmohan, Ward-11, Bihar
- Hours: 10:00 AM - 8:30 PM
- Phone: 9155146955
- Map: https://www.google.com/maps/search/?api=1&query=25.636306,85.992278

## Notes
- Voice typing needs a supported browser (such as Chrome), internet and microphone permission.
  It works on localhost or HTTPS.
- Document lists are general checklists. Confirm them before publishing.

Website designed and developed by Avinash Friend.
