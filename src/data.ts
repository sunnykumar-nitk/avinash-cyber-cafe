// Edit services here. Each item is "English|Hindi".
export const PHONE = "9155146955";
export const wa = (text: string) => `https://wa.me/91${PHONE}?text=${encodeURIComponent(text)}`;
export type Cat = { id: string; en: string; hi: string; color: string; docs: [string, string][]; items: string[] };
const basic: [string, string][] = [["Aadhaar card","आधार कार्ड"],["Passport size photo","पासपोर्ट साइज़ फोटो"],["Mobile number for OTP","OTP के लिए मोबाइल नंबर"]];
export const cats: Cat[] = [
 { id:"certificates", en:"Government Certificates", hi:"सरकारी प्रमाण पत्र", color:"#1537c9", docs:[...basic,["Address details","पता विवरण"]],
   items:["Caste Certificate|जाति प्रमाण पत्र","Residence Certificate|निवास प्रमाण पत्र","Income Certificate|आय प्रमाण पत्र","OBC NCL Certificate|OBC NCL प्रमाण पत्र","EWS Certificate|EWS प्रमाण पत्र"]},
 { id:"identity", en:"Identity Card Services", hi:"पहचान पत्र सेवाएँ", color:"#0a7d32", docs:[...basic,["Proof of date of birth and address","जन्म तिथि और पते का प्रमाण"]],
   items:["PAN Card New Application|पैन कार्ड नया आवेदन","Aadhaar Card Update Assistance|आधार कार्ड अपडेट सहायता","Voter ID Card New / Correction|वोटर आईडी कार्ड नया / सुधार","Driving Licence Learner / Permanent|ड्राइविंग लाइसेंस लर्नर / स्थायी"]},
 { id:"schemes", en:"Government Schemes", hi:"सरकारी योजनाएँ", color:"#6a1b9a", docs:[...basic,["Bank passbook","बैंक पासबुक"]],
   items:["MGNREGA Job Card|मनरेगा जॉब कार्ड","Ration Card New / Correction|राशन कार्ड नया / सुधार","Indira Awas / PMAY-G|इंदिरा आवास / पीएमएवाई-जी","Online Government Applications|ऑनलाइन सरकारी आवेदन"]},
 { id:"education", en:"Education Services", hi:"शिक्षा सेवाएँ", color:"#c25400", docs:[...basic,["Marksheets and certificates","अंक पत्र और प्रमाण पत्र"],["Signature and email ID","हस्ताक्षर और ईमेल आईडी"]],
   items:["Class 11 OFSS Admission|कक्षा 11 OFSS एडमिशन","Graduation Admission|स्नातक में नामांकन","Examination Forms|परीक्षा फॉर्म","Government Exam Online Forms|सरकारी परीक्षा के ऑनलाइन फॉर्म"]},
 { id:"exam", en:"Exam Question Types (Class 1 to 10)", hi:"परीक्षा के प्रश्न प्रकार (कक्षा 1 से 10)", color:"#c8101a", docs:[["Class, subject and chapter","कक्षा, विषय और अध्याय"]],
   items:["Objective Type (MCQ)|वस्तुनिष्ठ प्रश्न (MCQ)","True / False|सत्य / असत्य","Fill in the Blanks|रिक्त स्थान भरें","Matching Type|मिलान करें","Very Short Answer|अति लघु उत्तरीय प्रश्न","Short Answer|लघु उत्तरीय प्रश्न","Long Answer|दीर्घ उत्तरीय प्रश्न","Diagram / Map Based|चित्र / मानचित्र आधारित"]},
 { id:"printing", en:"Printing & Photo Services", hi:"फोटो कॉपी एवं प्रिंटिंग सेवाएँ", color:"#a3127f", docs:[["The file or original to print or copy","प्रिंट या कॉपी के लिए फाइल या मूल प्रति"]],
   items:["Photo Copy|फोटो कॉपी","PDF Print|PDF प्रिंट","Color Print|कलर प्रिंट","Photo (A4 Size)|फोटो (A4 साइज़)","Passport Size Photo|पासपोर्ट साइज़ फोटो"]},
 { id:"online", en:"Online Application Assistance", hi:"सभी ऑनलाइन सेवाएँ", color:"#086b5c", docs:[...basic,["Papers related to your request","आपके काम से जुड़े कागज़"]],
   items:["Aadhaar eKYC / Update Assistance|आधार eKYC / अपडेट सहायता","PAN Services|पैन सेवा","Income Tax Return (ITR) Assistance|आयकर रिटर्न (ITR) सहायता","Passport Services|पासपोर्ट सेवा","Railway Ticket Booking|रेलवे टिकट बुकिंग","IRCTC Tatkal Ticket|IRCTC तत्काल टिकट","Driving Licence Services|ड्राइविंग लाइसेंस सेवा","Voter ID Services|वोटर आईडी सेवा","RTO Vehicle Services|RTO वाहन सेवा","Bihar RTPS / Service Plus|बिहार RTPS / सर्विस प्लस"]},
];
