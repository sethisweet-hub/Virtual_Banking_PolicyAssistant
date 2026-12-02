import { createContext, useContext, useState } from "react";

const LanguageContext = createContext();

const translations = {
  en: {
    contact: "Contact",
    home: "Home",
    login: "Login",
    register: "Register",
    dashboard: "Dashboard",
    aiAssistant: "AI Assistant",
    policies: "Policies",
    chatHistory: "Chat History",
    profile: "Profile",
    settings: "Settings",
    logout: "Logout",

    welcome: "Welcome to Virtual Banking Policy Assistant",
    subtitle:
      "Get instant answers to banking policies using Artificial Intelligence",

    startChat: "Start Chat",
    explorePolicies: "Explore Policies",

    whyChoose: "Why Choose Our Platform",
    aiPowered: "AI Assistant",
    policyInfo: "Banking Policies",
    secure: "Secure",
    fast: "Fast",

    howItWorks: "How It Works",
    registerStep: "Register",
    askAI: "Ask AI",
    getAnswer: "Get Accurate Answer",

    createAccount: "Create Account",
    fullName: "Full Name",
    email: "Email Address",
    password: "Password",
    confirmPassword: "Confirm Password",

    alreadyAccount: "Already have an account?",
    dontHaveAccount: "Don't have an account?",

    send: "Send",
    askQuestion: "Ask your banking question...",

    language: "Language",
    heroTitle:
  "Understand Banking Policies with Artificial Intelligence",

heroDescription:
  "Get instant answers about RBI guidelines, KYC rules, loan policies, account opening, credit cards, and banking FAQs through our intelligent virtual assistant.",

assistance247: "24/7 AI Assistance",

secureReliable: "Secure & Reliable",

bankingAI: "Banking AI Assistant",

whatIsKyc: "What is KYC?",

kycAnswer:
  "KYC (Know Your Customer) is the verification process used by banks to confirm the identity of customers.",

requiredDocuments: "What documents are required?",

documentsAnswer:
  "Aadhaar Card, PAN Card, Passport, Driving Licence or Voter ID.",
  },

  hi: {
    contact: "संपर्क",
    heroTitle:
  "आर्टिफिशियल इंटेलिजेंस के साथ बैंकिंग नीतियों को समझें",

heroDescription:
  "हमारे बुद्धिमान वर्चुअल असिस्टेंट के माध्यम से RBI दिशानिर्देशों, KYC नियमों, ऋण नीतियों, अकाउंट खोलने, क्रेडिट कार्ड और बैंकिंग FAQs के बारे में तुरंत उत्तर प्राप्त करें।",

assistance247: "24/7 AI सहायता",

secureReliable: "सुरक्षित और विश्वसनीय",

bankingAI: "बैंकिंग AI सहायक",

whatIsKyc: "KYC क्या है?",

kycAnswer:
  "KYC (Know Your Customer) एक सत्यापन प्रक्रिया है जिसका उपयोग बैंक ग्राहकों की पहचान की पुष्टि करने के लिए करते हैं।",

requiredDocuments: "कौन से दस्तावेज़ आवश्यक हैं?",

documentsAnswer:
  "आधार कार्ड, PAN कार्ड, पासपोर्ट, ड्राइविंग लाइसेंस या वोटर ID।",
    home: "होम",
    login: "लॉगिन",
    register: "रजिस्टर",
    dashboard: "डैशबोर्ड",
    aiAssistant: "AI सहायक",
    policies: "नीतियां",
    chatHistory: "चैट इतिहास",
    profile: "प्रोफ़ाइल",
    settings: "सेटिंग्स",
    logout: "लॉगआउट",

    welcome: "वर्चुअल बैंकिंग पॉलिसी असिस्टेंट में आपका स्वागत है",
    subtitle:
      "आर्टिफिशियल इंटेलिजेंस की मदद से बैंकिंग नीतियों के तुरंत उत्तर प्राप्त करें",

    startChat: "चैट शुरू करें",
    explorePolicies: "नीतियां देखें",

    whyChoose: "हमारा प्लेटफॉर्म क्यों चुनें",
    aiPowered: "AI सहायक",
    policyInfo: "बैंकिंग नीतियां",
    secure: "सुरक्षित",
    fast: "तेज़",

    howItWorks: "यह कैसे काम करता है",
    registerStep: "रजिस्टर करें",
    askAI: "AI से पूछें",
    getAnswer: "सटीक उत्तर प्राप्त करें",

    createAccount: "अकाउंट बनाएं",
    fullName: "पूरा नाम",
    email: "ईमेल पता",
    password: "पासवर्ड",
    confirmPassword: "पासवर्ड की पुष्टि करें",

    alreadyAccount: "क्या आपका पहले से अकाउंट है?",
    dontHaveAccount: "क्या आपका अकाउंट नहीं है?",

    send: "भेजें",
    askQuestion: "अपना बैंकिंग प्रश्न पूछें...",

    language: "भाषा",
  },

  gu: {
    contact: "સંપર્ક",
    heroTitle:
  "આર્ટિફિશિયલ ઇન્ટેલિજન્સ સાથે બેંકિંગ નીતિઓને સમજો",

heroDescription:
  "અમારા બુદ્ધિશાળી વર્ચ્યુઅલ આસિસ્ટન્ટ દ્વારા RBI માર્ગદર્શિકા, KYC નિયમો, લોન નીતિઓ, એકાઉન્ટ ખોલવા, ક્રેડિટ કાર્ડ અને બેંકિંગ FAQs વિશે તાત્કાલિક જવાબો મેળવો.",

assistance247: "24/7 AI સહાય",

secureReliable: "સુરક્ષિત અને વિશ્વસનીય",

bankingAI: "બેંકિંગ AI સહાયક",

whatIsKyc: "KYC શું છે?",

kycAnswer:
  "KYC (Know Your Customer) એક ચકાસણી પ્રક્રિયા છે જેનો ઉપયોગ બેંકો ગ્રાહકોની ઓળખની પુષ્ટિ કરવા માટે કરે છે.",

requiredDocuments: "કયા દસ્તાવેજો જરૂરી છે?",

documentsAnswer:
  "આધાર કાર્ડ, PAN કાર્ડ, પાસપોર્ટ, ડ્રાઇવિંગ લાઇસન્સ અથવા મતદાર ID.",
    home: "હોમ",
    login: "લૉગિન",
    register: "રજિસ્ટર",
    dashboard: "ડેશબોર્ડ",
    aiAssistant: "AI સહાયક",
    policies: "નીતિઓ",
    chatHistory: "ચેટ ઇતિહાસ",
    profile: "પ્રોફાઇલ",
    settings: "સેટિંગ્સ",
    logout: "લૉગઆઉટ",

    welcome: "વર્ચ્યુઅલ બેંકિંગ પોલિસી આસિસ્ટન્ટમાં આપનું સ્વાગત છે",
    subtitle:
      "આર્ટિફિશિયલ ઇન્ટેલિજન્સનો ઉપયોગ કરીને બેંકિંગ નીતિઓના તાત્કાલિક જવાબો મેળવો",

    startChat: "ચેટ શરૂ કરો",
    explorePolicies: "નીતિઓ જુઓ",

    whyChoose: "અમારું પ્લેટફોર્મ શા માટે પસંદ કરવું",
    aiPowered: "AI સહાયક",
    policyInfo: "બેંકિંગ નીતિઓ",
    secure: "સુરક્ષિત",
    fast: "ઝડપી",

    howItWorks: "તે કેવી રીતે કાર્ય કરે છે",
    registerStep: "રજિસ્ટર કરો",
    askAI: "AI ને પૂછો",
    getAnswer: "સચોટ જવાબ મેળવો",

    createAccount: "એકાઉન્ટ બનાવો",
    fullName: "પૂરું નામ",
    email: "ઇમેઇલ સરનામું",
    password: "પાસવર્ડ",
    confirmPassword: "પાસવર્ડની પુષ્ટિ કરો",

    alreadyAccount: "શું તમારું પહેલેથી એકાઉન્ટ છે?",
    dontHaveAccount: "શું તમારું એકાઉન્ટ નથી?",

    send: "મોકલો",
    askQuestion: "તમારો બેંકિંગ પ્રશ્ન પૂછો...",

    language: "ભાષા",
  },
};

export const LanguageProvider = ({ children }) => {
  const [language, setLanguage] = useState(
    localStorage.getItem("language") || "en"
  );

  const changeLanguage = (lang) => {
    setLanguage(lang);
    localStorage.setItem("language", lang);
  };

  const t = (key) => {
    return translations[language][key] || key;
  };

  return (
    <LanguageContext.Provider
      value={{
        language,
        changeLanguage,
        t,
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  return useContext(LanguageContext);
};