import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

// Helper: reuse English hero/roles for languages where only nav is provided (to avoid incomplete UI)
const baseHero = {
  slide1_title: "Discover India's Living Heritage",
  slide1_sub: 'Journey through 5000 years of cultural magnificence and timeless traditions',
  slide2_title: 'Celebrate Sacred Festivals',
  slide2_sub: 'Experience the divine colors, ancient rituals, and spiritual joy of India',
  slide3_title: 'Marvel at Architectural Wonders',
  slide3_sub: 'From magnificent temples to majestic palaces and historic monuments',
  slide4_title: 'Preserve Ancient Craftsmanship',
  slide4_sub: 'Support master artisans keeping millennia-old traditions alive',
  explore: 'Explore Heritage',
  virtual: 'Virtual Tours'
};
const baseRoles = { guardian: 'Heritage Guardian', explorer: 'Heritage Explorer' };

// Base translations for new features
const baseVolunteer = {
  becomeVolunteer: 'Become Volunteer',
  heritageGuardian: 'Heritage Guardian',
  volunteerApplication: 'Volunteer Application',
  applicationSuccess: 'Application Successful!',
  thankYouVolunteer: 'Thank you for joining our heritage preservation mission!'
};

const baseAR = {
  arExperience: 'AR Experience',
  vrExperience: 'VR Experience',
  immersiveHeritage: 'Immersive Heritage',
  startAR: 'Start AR Tour',
  enterVR: 'Enter VR World',
  launchAR: 'Launch AR',
  startVRTour: 'Start VR Tour',
  arvrExperiences: 'AR/VR Heritage Experiences'
};

const basePages = {
  privacyPolicy: 'Privacy Policy',
  termsOfService: 'Terms of Service',
  aboutUs: 'About Us',
  privacyTitle: 'Your privacy is important to us',
  termsTitle: 'Please read these terms carefully',
  aboutTitle: 'Preserving India\'s cultural heritage through technology',
  lastUpdated: 'Last updated'
};

const baseCommon = {
  loading: 'Loading...',
  error: 'Error',
  success: 'Success',
  close: 'Close',
  submit: 'Submit',
  cancel: 'Cancel',
  next: 'Next',
  previous: 'Previous',
  getStarted: 'Get Started',
  learnMore: 'Learn More',
  viewAll: 'View All',
  readMore: 'Read More'
};

export const resources = {
  en: { 
    translation: { 
      nav: { home: 'Home', states: 'States & UT', festivals: 'Festivals', heritage: 'Heritage Sites', arvr: 'AR/VR', gallery: 'Gallery', marketplace: 'Marketplace', blog: 'Blog', map: 'Map', about: 'About Me', contact: 'Contact', others: 'Others', login: 'Login', logout: 'Logout', dashboard: 'Dashboard' }, 
      hero: baseHero, 
      roles: baseRoles,
      volunteer: baseVolunteer,
      arvr: baseAR,
      pages: basePages,
      common: baseCommon
    } 
  },
  hi: { 
    translation: { 
      nav: { home: 'होम', states: 'राज्य व केंद्र शासित', festivals: 'त्योहार', heritage: 'विरासत स्थल', arvr: 'एआर/वीआर', gallery: 'गैलरी', marketplace: 'बाज़ार', blog: 'ब्लॉग', map: 'मानचित्र', about: 'मेरे बारे में', contact: 'संपर्क', others: 'अन्य', login: 'लॉगिन', logout: 'लॉगआउट', dashboard: 'डैशबोर्ड' }, 
      hero: { ...baseHero, slide1_title: 'भारत की जीवित धरोहर खोजें', slide1_sub: '5000 वर्षों की सांस्कृतिक भव्यता और कालातीत परंपराओं की यात्रा', slide2_title: 'पवित्र त्योहारों का उत्सव मनाएँ', slide2_sub: 'भारत के दिव्य रंग, प्राचीन अनुष्ठान और आध्यात्मिक आनंद का अनुभव करें', slide3_title: 'वास्तुशिल्प चमत्कारों को निहारें', slide3_sub: 'भव्य मंदिरों से लेकर ऐतिहासिक स्मारकों तक', slide4_title: 'प्राचीन शिल्पकला को संरक्षित करें', slide4_sub: 'ऐसे कारीगरों का समर्थन करें जो सहस्राब्दियों पुरानी परंपराओं को जीवित रखे हुए हैं', explore: 'विरासत देखें', virtual: 'वर्चुअल टूर' }, 
      roles: { guardian: 'विरासत संरक्षक', explorer: 'विरासत खोजकर्ता' },
      volunteer: {
        becomeVolunteer: 'स्वयंसेवक बनें',
        heritageGuardian: 'विरासत संरक्षक',
        volunteerApplication: 'स्वयंसेवक आवेदन',
        applicationSuccess: 'आवेदन सफल!',
        thankYouVolunteer: 'हमारे विरासत संरक्षण मिशन में शामिल होने के लिए धन्यवाद!',
        dashboard: 'स्वयंसेवक डैशबोर्ड',
        myTasks: 'मेरे कार्य',
        completedTasks: 'पूर्ण कार्य',
        totalPoints: 'कुल अंक',
        currentRank: 'वर्तमान रैंक',
        joinMission: 'हमारे मिशन में शामिल हों',
        makeImpact: 'प्रभाव डालें'
      },
      arvr: {
        arExperience: 'एआर अनुभव',
        vrExperience: 'वीआर अनुभव',
        immersiveHeritage: 'विशेष विरासत',
        startAR: 'एआर टूर शुरू करें',
        enterVR: 'वीआर दुनिया में प्रवेश करें',
        launchAR: 'एआर लॉन्च करें',
        startVRTour: 'वीआर टूर शुरू करें',
        arvrExperiences: 'एआर/वीआर विरासत अनुभव',
        exploreVirtually: 'वर्चुअल एक्सप्लोर करें',
        virtualTour: 'वर्चुअल टूर',
        experienceHeritage: 'अत्याधुनिक एआर/वीआर तकनीक के माध्यम से हमारे विरासत स्थलों का अनुभव करें'
      },
      pages: {
        privacyPolicy: 'गोपनीयता नीति',
        termsOfService: 'सेवा की शर्तें',
        aboutUs: 'हमारे बारे में',
        privacyTitle: 'आपकी गोपनीयता हमारे लिए महत्वपूर्ण है',
        termsTitle: 'कृपया इन शर्तों को ध्यान से पढ़ें',
        aboutTitle: 'प्रौद्योगिकी के माध्यम से भारत की सांस्कृतिक विरासत का संरक्षण',
        lastUpdated: 'अंतिम अपडेट',
        company: 'कंपनी',
        legal: 'कानूनी',
        support: 'सहायता'
      },
      common: {
        loading: 'लोड हो रहा है...',
        error: 'त्रुटि',
        success: 'सफलता',
        close: 'बंद करें',
        submit: 'जमा करें',
        cancel: 'रद्द करें',
        next: 'अगला',
        previous: 'पिछला',
        getStarted: 'शुरू करें',
        learnMore: 'और जानें',
        viewAll: 'सभी देखें',
        readMore: 'और पढ़ें',
        backToHome: 'होम पर वापस',
        pageNotFound: 'पेज नहीं मिला',
        somethingWentWrong: 'कुछ गलत हुआ'
      }
    } 
  },
  mr: { 
    translation: { 
      nav: { home: 'मुख्यपृष्ठ', states: 'राज्य व केंद्रशासित', festivals: 'सण', heritage: 'वारसा स्थळे', arvr: 'एआर/व्हीआर', gallery: 'गॅलरी', marketplace: 'बाजार', blog: 'ब्लॉग', about: 'माझ्याबद्दल', contact: 'संपर्क', others: 'इतर', login: 'लॉगिन', logout: 'लॉगआउट', dashboard: 'डॅशबोर्ड' }, 
      hero: { ...baseHero, slide1_title: 'भारतातील सजीव वारसा शोधा', slide1_sub: '५००० वर्षांच्या सांस्कृतिक वैभव आणि चिरंतन परंपरांचा प्रवास', slide2_title: 'पवित्र उत्सव साजरे करा', slide2_sub: 'भारताचे रंग, प्राचीन विधी आणि आध्यात्मिक आनंद अनुभव', slide3_title: 'स्थापत्य चमत्कारांचे कौतुक करा', slide3_sub: 'भव्य देवळांपासून ऐतिहासिक स्मारकांपर्यंत', slide4_title: 'प्राचीन कारागिरीचे जतन करा', slide4_sub: 'हजारो वर्षांच्या परंपरा जिवंत ठेवणाऱ्या कारागिरांना साथ द्या', explore: 'वारसा पहा', virtual: 'व्हर्च्युअल टूर' }, 
      roles: { guardian: 'वारसा संरक्षक', explorer: 'वारसा शोधकर्ता' },
      volunteer: {
        becomeVolunteer: 'स्वयंसेवक व्हा',
        heritageGuardian: 'वारसा संरक्षक',
        volunteerApplication: 'स्वयंसेवक अर्ज',
        applicationSuccess: 'अर्ज यशस्वी!',
        thankYouVolunteer: 'आमच्या वारसा संरक्षण मोहिमेत सामील झाल्याबद्दल धन्यवाद!',
        dashboard: 'स्वयंसेवक डॅशबोर्ड',
        myTasks: 'माझी कामे',
        completedTasks: 'पूर्ण कामे',
        totalPoints: 'एकूण गुण',
        currentRank: 'सध्याची रँक',
        joinMission: 'आमच्या मोहिमेत सामील व्हा',
        makeImpact: 'प्रभाव निर्माण करा'
      },
      arvr: baseAR,
      pages: basePages,
      common: baseCommon
    } 
  },
  as: { translation: { nav: { home: 'হোম', states: 'ৰাজ্য আৰু কেন্দ্ৰশাসিত', festivals: 'উৎসৱ', heritage: 'ঐতিহ্য স্থান', arvr: 'এ আৰ/ভি আৰ', gallery: 'গেলাৰী', marketplace: 'বজাৰ', blog: 'ব্লগ', about: 'বিষয়ে', contact: 'যোগাযোগ', others: 'অন্য', login: 'লগ ইন', logout: 'লগ আউট', dashboard: 'ডেশ্ববোর্ড' }, hero: baseHero, roles: baseRoles, volunteer: baseVolunteer, arvr: baseAR, pages: basePages, common: baseCommon } },
  bn: { translation: { nav: { home: 'হোম', states: 'রাজ্য ও কেন্দ্রশাসিত', festivals: 'উৎসব', heritage: 'ঐতিহ্য স্থান', arvr: 'এআর/ভিআর', gallery: 'গ্যালারি', marketplace: 'বাজার', blog: 'ব্লগ', about: 'সম্পর্কে', contact: 'যোগাযোগ', others: 'অন্যান্য', login: 'লগইন', logout: 'লগআউট', dashboard: 'ড্যাশবোর্ড' }, hero: baseHero, roles: baseRoles, volunteer: baseVolunteer, arvr: baseAR, pages: basePages, common: baseCommon } },
  brx: { translation: { nav: { home: 'हॊम', states: 'राज्या आरो केन्द्र', festivals: 'फुंसी', heritage: 'हरिटेज थान', arvr: 'AR/VR', gallery: 'गैलेरी', marketplace: 'बाजार', blog: 'ब्लग', about: 'बिथोन', contact: 'सम्पर्क', others: 'आरो', login: 'लगइन', logout: 'लगआउट', dashboard: 'डेशबोर्ड' }, hero: baseHero, roles: baseRoles, volunteer: baseVolunteer, arvr: baseAR, pages: basePages, common: baseCommon } },
  doi: { translation: { nav: { home: 'घर', states: 'रजते ते केंदर', festivals: 'त्योहार', heritage: 'विरासत ठांव', arvr: 'AR/VR', gallery: 'गैलरी', marketplace: 'बाज़ार', blog: 'ब्लॉग', about: 'बारे', contact: 'संपर्क', others: 'होर', login: 'लॉगिन', logout: 'लॉगआउट', dashboard: 'डैशबोर्ड' }, hero: baseHero, roles: baseRoles, volunteer: baseVolunteer, arvr: baseAR, pages: basePages, common: baseCommon } },
  gu: { translation: { nav: { home: 'મુખપૃષ્ઠ', states: 'રાજ્યો અને કેન્દ્રશાસિત', festivals: 'ઉત્સવો', heritage: 'વૈભવ સ્થળો', arvr: 'એઆર/વીઆર', gallery: 'ગેલેરી', marketplace: 'બજાર', blog: 'બ્લોગ', about: 'વિશે', contact: 'સંપર્ક', others: 'અન્ય', login: 'લૉગિન', logout: 'લૉગઆઉટ', dashboard: 'ડૅશબોર્ડ' }, hero: baseHero, roles: baseRoles, volunteer: baseVolunteer, arvr: baseAR, pages: basePages, common: baseCommon } },
  kn: { translation: { nav: { home: 'ಮುಖಪುಟ', states: 'ರಾಜ್ಯಗಳು ಮತ್ತು ಕೇಂದ್ರಾಡಳಿತ', festivals: 'ಹಬ್ಬಗಳು', heritage: 'ಪಾರಂಪರ್ಯ ತಾಣಗಳು', arvr: 'ಎಆರ್/ವಿಆರ್', gallery: 'ಗ್ಯಾಲರಿ', marketplace: 'ಮಾರುಕಟ್ಟೆ', blog: 'ಬ್ಲಾಗ್', about: 'ಬಗ್ಗೆ', contact: 'ಸಂಪರ್ಕ', others: 'ಇತರೆ', login: 'ಲಾಗಿನ್', logout: 'ಲಾಗ್ಔಟ್', dashboard: 'ಡ್ಯಾಶ್ಬೋರ್ಡ್' }, hero: baseHero, roles: baseRoles, volunteer: baseVolunteer, arvr: baseAR, pages: basePages, common: baseCommon } },
  ks: { translation: { nav: { home: 'ہوم', states: 'ریاستٕ', festivals: 'تہوار', heritage: 'ورثہ مقامات', arvr: 'اے آر/وی آر', gallery: 'گیلری', marketplace: 'بازار', blog: 'بلاگ', about: 'بارے', contact: 'رابطہ', others: 'دوسرا', login: 'لاگ ان', logout: 'لاگ آوٹ', dashboard: 'ڈیش بورڈ' }, hero: baseHero, roles: baseRoles, volunteer: baseVolunteer, arvr: baseAR, pages: basePages, common: baseCommon } },
  kok: { translation: { nav: { home: 'होम', states: 'राज्य आनी केंद्रशासित', festivals: 'सण', heritage: 'वारसा थांव', arvr: 'AR/VR', gallery: 'गॅलरी', marketplace: 'बजार', blog: 'ब्लॉग', about: 'बद्दल', contact: 'संपर्क', others: 'अन्न', login: 'लॉगिन', logout: 'लॉगआउट', dashboard: 'डॅशबोर्ड' }, hero: baseHero, roles: baseRoles, volunteer: baseVolunteer, arvr: baseAR, pages: basePages, common: baseCommon } },
  mai: { translation: { nav: { home: 'मुखपृष्ठ', states: 'राज्य आ केंद्रशासित', festivals: 'पर्व', heritage: 'विरासत स्थल', arvr: 'AR/VR', gallery: 'गेलरी', marketplace: 'बाजार', blog: 'ब्लॉग', about: 'बारे', contact: 'संपर्क', others: 'अन्य', login: 'लॉगिन', logout: 'लॉगआउट', dashboard: 'डैशबोर्ड' }, hero: baseHero, roles: baseRoles, volunteer: baseVolunteer, arvr: baseAR, pages: basePages, common: baseCommon } },
  ml: { translation: { nav: { home: 'ഹോം', states: 'സംസ്ഥാനങ്ങളും കേന്ദ്രഭരണവും', festivals: 'ഉത്സവങ്ങൾ', heritage: 'പൈതൃക സൈറ്റുകൾ', arvr: 'AR/VR', gallery: 'ഗാലറി', marketplace: 'മാർക്കറ്റ്', blog: 'ബ്ലോഗ്', about: 'കുറിച്ച്', contact: 'ബന്ധപ്പെടുക', others: 'മറ്റുള്ളവ', login: 'ലോഗിൻ', logout: 'ലോഗൗട്ട്', dashboard: 'ഡാഷ്ബോർഡ്' }, hero: baseHero, roles: baseRoles, volunteer: baseVolunteer, arvr: baseAR, pages: basePages, common: baseCommon } },
  mni: { translation: { nav: { home: 'হোম', states: 'ꯔꯥꯖꯇꯤ', festivals: 'ꯍꯥꯡꯅꯥ', heritage: 'ꯍꯔꯤꯇꯦꯖ', arvr: 'AR/VR', gallery: 'ꯒꯦꯜꯂꯔꯤ', marketplace: 'ꯃꯥꯔꯁꯤ', blog: 'ꯕ꯭ꯂꯣꯒ', about: 'ꯑꯣꯏꯅꯥ', contact: 'ꯃꯔꯦꯛ', others: 'ꯑꯣꯏꯅꯥꯛ', login: 'ꯂꯣꯒꯏꯟ', logout: 'ꯂꯣꯒꯏꯟ ꯑꯁꯤꯟ', dashboard: 'ꯗꯦꯁꯕꯣꯔꯗ' }, hero: baseHero, roles: baseRoles, volunteer: baseVolunteer, arvr: baseAR, pages: basePages, common: baseCommon } },
  ne: { translation: { nav: { home: 'गृहपृष्ठ', states: 'राज्य तथा संघ', festivals: 'चाडपर्व', heritage: 'धरोहर स्थल', arvr: 'AR/VR', gallery: 'ग्यालेरी', marketplace: 'बजार', blog: 'ब्लग', about: 'बारेमा', contact: 'सम्पर्क', others: 'अन्य', login: 'लगइन', logout: 'लगआउट', dashboard: 'ड्यासबोर्ड' }, hero: baseHero, roles: baseRoles, volunteer: baseVolunteer, arvr: baseAR, pages: basePages, common: baseCommon } },
  or: { translation: { nav: { home: 'ମୁଖ୍ୟପୃଷ୍ଠା', states: 'ରାଜ୍ୟ ଏବଂ କେନ୍ଦ୍ରଶାସିତ', festivals: 'ପର୍ବପର୍ବାଣୀ', heritage: 'ଐତିହ୍ୟ ସ୍ଥଳୀ', arvr: 'AR/VR', gallery: 'ଗ୍ୟାଲେରୀ', marketplace: 'ବଜାର', blog: 'ବ୍ଲଗ୍', about: 'ବିଷୟରେ', contact: 'ଯୋଗାଯୋଗ', others: 'ଅନ୍ୟ', login: 'ଲଗଇନ୍', logout: 'ଲଗଆଉଟ୍', dashboard: 'ଡାଶବୋର୍ଡ' }, hero: baseHero, roles: baseRoles, volunteer: baseVolunteer, arvr: baseAR, pages: basePages, common: baseCommon } },
  pa: { translation: { nav: { home: 'ਘਰ', states: 'ਰਾਜ ਅਤੇ ਕੇਂਦਰਸ਼ਾਸ਼ਿਤ', festivals: 'ਤਿਉਹਾਰ', heritage: 'ਵਿਰਾਸਤ ਸਥਲ', arvr: 'AR/VR', gallery: 'ਗੈਲਰੀ', marketplace: 'ਬਾਜ਼ਾਰ', blog: 'ਬਲਾਗ', about: 'ਬਾਰੇ', contact: 'ਸੰਪਰਕ', others: 'ਹੋਰ', login: 'ਲਾਗਇਨ', logout: 'ਲਾਗਆਉਟ', dashboard: 'ਡੈਸ਼ਬੋਰਡ' }, hero: baseHero, roles: baseRoles, volunteer: baseVolunteer, arvr: baseAR, pages: basePages, common: baseCommon } },
  sa: { translation: { nav: { home: 'गृहपृष्ठम्', states: 'राज्यानि च केन्द्रशासितानि', festivals: 'उत्सवाः', heritage: 'ऐतिहासिक स्थले', arvr: 'AR/VR', gallery: 'चित्रशाला', marketplace: 'वणिज्यस्थलम्', blog: 'ब्लॉग', about: 'मम विषये', contact: 'सम्पर्कः', others: 'अन्ये', login: 'प्रवेशः', logout: 'निर्गमनम्', dashboard: 'फलके' }, hero: baseHero, roles: baseRoles, volunteer: baseVolunteer, arvr: baseAR, pages: basePages, common: baseCommon } },
  sat: { translation: { nav: { home: 'ᱦᱤᱥᱟᱹ', states: 'ᱨᱟᱡ ᱟᱨ ᱠᱟᱱᱰᱨᱟ', festivals: 'ᱯᱟᱨᱮᱢ', heritage: 'ᱦᱟᱹᱨᱤᱛᱮᱡ', arvr: 'AR/VR', gallery: 'ᱜᱮᱞᱟᱨᱤ', marketplace: 'ᱵᱟᱡᱟᱨ', blog: 'ᱵᱞᱚᱜ', about: 'ᱵᱟᱨᱮ', contact: 'ᱠᱚᱞᱚᱜ', others: 'ᱮᱴᱟᱜ', login: 'ᱞᱚᱜᱤᱱ', logout: 'ᱞᱚᱜᱤᱱ ᱚᱱᱯᱚᱨᱴ', dashboard: 'ᱰᱮᱥᱵᱚᱨᱰ' }, hero: baseHero, roles: baseRoles, volunteer: baseVolunteer, arvr: baseAR, pages: basePages, common: baseCommon } },
  sd: { translation: { nav: { home: 'گهر', states: 'صوبا۽ وفاقي', festivals: 'ٽيهاڙ', heritage: 'ورثو ماڳ', arvr: 'AR/VR', gallery: 'گيلري', marketplace: 'بازار', blog: 'بلاگ', about: 'بابت', contact: 'رابطو', others: 'ٻيا', login: 'لاگ ان', logout: 'لاگ آئوٽ', dashboard: 'ڊيش بورڊ' }, hero: baseHero, roles: baseRoles, volunteer: baseVolunteer, arvr: baseAR, pages: basePages, common: baseCommon } },
  ta: { translation: { nav: { home: 'முகப்பு', states: 'மாநிலங்கள் & யூ.டி', festivals: 'திருவிழாக்கள்', heritage: 'பாரம்பரிய தளங்கள்', arvr: 'AR/VR', gallery: 'காட்சியகம்', marketplace: 'சந்தை', blog: 'வலைப்பதிவு', about: 'என்னை பற்றி', contact: 'தொடர்பு', others: 'மற்றவை', login: 'உள்நுழை', logout: 'வெளியேறு', dashboard: 'டாஷ்போர்டு' }, hero: baseHero, roles: baseRoles, volunteer: baseVolunteer, arvr: baseAR, pages: basePages, common: baseCommon } },
  te: { translation: { nav: { home: 'హోమ్', states: 'రాష్ట్రాలు & యుటి', festivals: 'పండుగలు', heritage: 'వారసత్వ స్థలాలు', arvr: 'AR/VR', gallery: 'గ్యాలరీ', marketplace: 'మార్కెట్', blog: 'బ్లాగ్', about: 'గురించి', contact: 'సంప్రదించండి', others: 'ఇతర', login: 'లాగిన్', logout: 'లాగౌట్', dashboard: 'డ్యాష్‌బోర్డ్' }, hero: baseHero, roles: baseRoles, volunteer: baseVolunteer, arvr: baseAR, pages: basePages, common: baseCommon } },
  ur: { translation: { nav: { home: 'ہوم', states: 'ریاستیں اور یونین', festivals: 'تہوار', heritage: 'ورثہ مقامات', arvr: 'AR/VR', gallery: 'گیلری', marketplace: 'بازار', blog: 'بلاگ', about: 'میرے بارے میں', contact: 'رابطہ', others: 'دیگر', login: 'لاگ ان', logout: 'لاگ آؤٹ', dashboard: 'ڈیش بورڈ' }, hero: baseHero, roles: baseRoles, volunteer: baseVolunteer, arvr: baseAR, pages: basePages, common: baseCommon } }
};

export const supportedLanguages: { code: string; label: string; native: string; flag: string }[] = [
  { code: 'en', label: 'English', native: 'English', flag: '🇺🇸' },
  { code: 'hi', label: 'Hindi', native: 'हिन्दी', flag: '🇮🇳' },
  { code: 'mr', label: 'Marathi', native: 'मराठी', flag: '🇮🇳' },
  { code: 'as', label: 'Assamese', native: 'অসমীয়া', flag: '🇮🇳' },
  { code: 'bn', label: 'Bengali', native: 'বাংলা', flag: '🇮🇳' },
  { code: 'brx', label: 'Bodo', native: 'बरʼ', flag: '🇮🇳' },
  { code: 'doi', label: 'Dogri', native: 'डोगरी', flag: '🇮🇳' },
  { code: 'gu', label: 'Gujarati', native: 'ગુજરાતી', flag: '🇮🇳' },
  { code: 'kn', label: 'Kannada', native: 'ಕನ್ನಡ', flag: '🇮🇳' },
  { code: 'ks', label: 'Kashmiri', native: 'کٲشُر', flag: '🇮🇳' },
  { code: 'kok', label: 'Konkani', native: 'कोंकणी', flag: '🇮🇳' },
  { code: 'mai', label: 'Maithili', native: 'मैथिली', flag: '🇮🇳' },
  { code: 'ml', label: 'Malayalam', native: 'മലയാളം', flag: '🇮🇳' },
  { code: 'mni', label: 'Manipuri', native: 'ꯃꯤꯇꯩ', flag: '🇮🇳' },
  { code: 'ne', label: 'Nepali', native: 'नेपाली', flag: '🇳🇵' },
  { code: 'or', label: 'Odia', native: 'ଓଡ଼ିଆ', flag: '🇮🇳' },
  { code: 'pa', label: 'Punjabi', native: 'ਪੰਜਾਬੀ', flag: '🇮🇳' },
  { code: 'sa', label: 'Sanskrit', native: 'संस्कृतम्', flag: '🇮🇳' },
  { code: 'sat', label: 'Santali', native: 'ᱥᱟᱱᱛᱟᱲᱤ', flag: '🇮🇳' },
  { code: 'sd', label: 'Sindhi', native: 'سنڌي', flag: '🇮🇳' },
  { code: 'ta', label: 'Tamil', native: 'தமிழ்', flag: '🇮🇳' },
  { code: 'te', label: 'Telugu', native: 'తెలుగు', flag: '🇮🇳' },
  { code: 'ur', label: 'Urdu', native: 'اردو', flag: '🇮🇳' }
];

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: 'en',
    fallbackLng: 'en',
    interpolation: { escapeValue: false },
    supportedLngs: supportedLanguages.map(l => l.code)
  });

export default i18n;
