// Edit services here. Each item is "English|Hindi".
export const PHONE = "9155146955";
export const wa = (text: string) => `https://wa.me/91${PHONE}?text=${encodeURIComponent(text)}`;
export type Cat = { id: string; en: string; hi: string; docs: [string, string][]; items: string[] };
const basic: [string, string][] = [["Aadhaar card","आधार कार्ड"],["Passport size photo","पासपोर्ट साइज़ फोटो"],["Mobile number for OTP","OTP के लिए मोबाइल नंबर"]];
export const cats: Cat[] = [
 {id:"certificates",en:"Government Certificates",hi:"सरकारी प्रमाण पत्र",docs:[...basic,["Address details","पता विवरण"]],items:`Caste Certificate|जाति प्रमाण पत्र|Application help for caste proof|जाति प्रमाण के आवेदन में मदद
Residence Certificate|निवास प्रमाण पत्र|Apply for proof of residence|निवास प्रमाण के लिए आवेदन
Income Certificate|आय प्रमाण पत्र|Apply for proof of income|आय प्रमाण के लिए आवेदन
OBC NCL Certificate|OBC NCL प्रमाण पत्र|Non-creamy layer application|नॉन-क्रीमी लेयर आवेदन
EWS Certificate|EWS प्रमाण पत्र|Economically weaker section application|आर्थिक रूप से कमजोर वर्ग आवेदन`.split("\n")},
 {id:"identity",en:"Identity & Documentation",hi:"पहचान एवं दस्तावेज़",docs:[...basic,["Proof of date of birth and address","जन्म तिथि और पते का प्रमाण"]],items:`PAN Card|पैन कार्ड|New application and correction|नया आवेदन और सुधार
Aadhaar Related Services|आधार सेवाएँ|eKYC and update assistance|eKYC और अपडेट सहायता
Voter ID|वोटर आईडी|New card or correction|नया कार्ड या सुधार
Driving Licence Assistance|ड्राइविंग लाइसेंस सहायता|Learner and permanent licence|लर्नर और स्थायी लाइसेंस`.split("\n")},
 {id:"schemes",en:"Government Schemes",hi:"सरकारी योजनाएँ",docs:[...basic,["Bank passbook","बैंक पासबुक"]],items:`MGNREGA|मनरेगा|Job card applications|जॉब कार्ड आवेदन
Ration Card|राशन कार्ड|New card or correction|नया कार्ड या सुधार
PMAY|प्रधानमंत्री आवास योजना|Housing scheme application help|आवास योजना आवेदन में मदद
Other Government Scheme Applications|अन्य सरकारी योजना आवेदन|Help applying online|ऑनलाइन आवेदन में मदद`.split("\n")},
 {id:"education",en:"Education & Student Services",hi:"शिक्षा एवं छात्र सेवाएँ",docs:[...basic,["Marksheets and certificates","अंक पत्र और प्रमाण पत्र"]],items:`OFSS Admission|OFSS एडमिशन|Class 11 admission forms|कक्षा 11 नामांकन फॉर्म
Graduation Admission|स्नातक नामांकन|College admission forms|कॉलेज नामांकन फॉर्म
Examination Forms|परीक्षा फॉर्म|Board, college and government exams|बोर्ड, कॉलेज और सरकारी परीक्षा
Scholarship Applications|छात्रवृत्ति आवेदन|Online scholarship forms|ऑनलाइन छात्रवृत्ति फॉर्म
Results and Admit Cards|रिज़ल्ट और एडमिट कार्ड|Check, download and print|देखें, डाउनलोड और प्रिंट करें`.split("\n")},
 {id:"exam",en:"Exam Question Types (Class 1 to 10)",hi:"परीक्षा के प्रश्न प्रकार (कक्षा 1 से 10)",docs:[["Class, subject and chapter","कक्षा, विषय और अध्याय"]],items:`Objective Type (MCQ)|वस्तुनिष्ठ प्रश्न (MCQ)|Class 1 to 10 practice questions|कक्षा 1 से 10 अभ्यास प्रश्न
True / False|सत्य / असत्य|Class 1 to 10 practice questions|कक्षा 1 से 10 अभ्यास प्रश्न
Fill in the Blanks|रिक्त स्थान भरें|Class 1 to 10 practice questions|कक्षा 1 से 10 अभ्यास प्रश्न
Matching Type|मिलान करें|Class 1 to 10 practice questions|कक्षा 1 से 10 अभ्यास प्रश्न
Very Short Answer|अति लघु उत्तरीय प्रश्न|Class 1 to 10 practice questions|कक्षा 1 से 10 अभ्यास प्रश्न
Short Answer|लघु उत्तरीय प्रश्न|Class 1 to 10 practice questions|कक्षा 1 से 10 अभ्यास प्रश्न
Long Answer|दीर्घ उत्तरीय प्रश्न|Class 1 to 10 practice questions|कक्षा 1 से 10 अभ्यास प्रश्न
Diagram / Map Based|चित्र / मानचित्र आधारित|Class 1 to 10 practice questions|कक्षा 1 से 10 अभ्यास प्रश्न`.split("\n")},
 {id:"printing",en:"Digital & Cyber Cafe Services",hi:"डिजिटल एवं साइबर कैफे सेवाएँ",docs:[["Your file or original document","आपकी फाइल या मूल दस्तावेज़"]],items:`Online Form Filling|ऑनलाइन फॉर्म भरना|Careful entry of your details|आपकी जानकारी की सावधानी से प्रविष्टि
Printing and Photocopy|प्रिंट और फोटो कॉपी|Black and white or colour|सादा या रंगीन
Photo and Document Scanning|फोटो और दस्तावेज़ स्कैनिंग|Clear digital copies|साफ़ डिजिटल कॉपी
Passport Size Photo|पासपोर्ट साइज़ फोटो|Photos for forms and IDs|फॉर्म और पहचान पत्र के लिए
A4 Size Photo|A4 साइज़ फोटो|Large photo prints|बड़ा फोटो प्रिंट
Resume and Document Typing|रिज़्यूमे और टाइपिंग|Hindi or English documents|हिंदी या अंग्रेज़ी दस्तावेज़
PDF Editing and Conversion|PDF एडिटिंग और कन्वर्ज़न|Edit, merge and convert files|फाइल बदलें और जोड़ें`.split("\n")},
 {id:"online",en:"Other Online Services",hi:"अन्य ऑनलाइन सेवाएँ",docs:[...basic,["Papers related to your request","आपके काम से जुड़े कागज़"]],items:`Bill Payment Assistance|बिल भुगतान सहायता|Electricity and other bills|बिजली और अन्य बिल
Online Registration|ऑनलाइन पंजीकरण|Sign-up help on portals|पोर्टल पर पंजीकरण
Application Status Checking|आवेदन स्थिति जाँच|Track a submitted application|जमा आवेदन की स्थिति
General Internet and Digital Assistance|इंटरनेट और डिजिटल सहायता|Email and other online tasks|ईमेल और अन्य काम
Income Tax Return (ITR) Assistance|आयकर रिटर्न (ITR) सहायता|Return filing help|रिटर्न भरने में मदद
Passport Services|पासपोर्ट सेवा|Application and appointment|आवेदन और अपॉइंटमेंट
Railway Ticket Booking|रेलवे टिकट बुकिंग|Train reservations|ट्रेन आरक्षण
IRCTC Tatkal Ticket|IRCTC तत्काल टिकट|Subject to availability|उपलब्धता के अनुसार
RTO Vehicle Services|RTO वाहन सेवा|Vehicle related applications|वाहन से जुड़े आवेदन
Bihar RTPS / Service Plus|बिहार RTPS / सर्विस प्लस|Online service applications|ऑनलाइन सेवा आवेदन`.split("\n")},
];
