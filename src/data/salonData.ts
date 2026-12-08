import type {
  BrandItem,
  FaqItem,
  GalleryItem,
  ServiceItem,
  Stylist,
  TestimonialItem,
} from '../types/salon';

export const SALON_BRANDS: BrandItem[] = [
  {
    id: 'loreal',
    name: "L'Oréal Professionnel",
    category: {
      en: 'Color & Haircare',
      as: 'কালাৰ আৰু হেয়াৰ কেয়াৰ',
      hi: 'कलर और हेयरकेयर',
    },
  },
  {
    id: 'kerastase',
    name: 'Kérastase',
    category: {
      en: 'Shampoos & Scalp Rituals',
      as: 'চেম্পু আৰু স্কাল্প স্পা',
      hi: 'शैंपू और स्कैल्प केयर',
    },
  },
  {
    id: 'olaplex',
    name: 'OLAPLEX',
    category: {
      en: 'Bond Repair Creams',
      as: 'বণ্ড ৰিপেয়াৰ ক্ৰীম',
      hi: 'बॉन्ड रिपेयर क्रीम',
    },
  },
  {
    id: 'moroccanoil',
    name: 'Moroccanoil',
    category: {
      en: 'Argan Serums & Masks',
      as: 'আৰ্গান চেৰাম আৰু মাস্ক',
      hi: 'आर्गन सीरम और मास्क',
    },
  },
  {
    id: 'schwarzkopf',
    name: 'Schwarzkopf Professional',
    category: {
      en: 'Smoothing & Styling',
      as: 'স্মুথিং আৰু ষ্টাইলিং',
      hi: 'स्मूदिंग और स्टाइलिंग',
    },
  },
  {
    id: 'wella',
    name: 'Wella Professionals',
    category: {
      en: 'Luminous Gloss',
      as: 'উজ্জ্বল গ্ল’ছ',
      hi: 'ल्यूमिनस ग्लॉस',
    },
  },
  {
    id: 'o3plus',
    name: 'O3+ Professional',
    category: {
      en: 'Radiance Creams & Facials',
      as: 'ফেচিয়েল আৰু ছালৰ ক্ৰীম',
      hi: 'फेशियल और स्किन क्रीम',
    },
  },
  {
    id: 'cheryls',
    name: "Cheryl's Cosmeceuticals",
    category: {
      en: 'Barrier Renewal Skincare',
      as: 'ছাল সজীৱকৰণ সামগ্ৰী',
      hi: 'स्किनकेयर क्रीम्स',
    },
  },
  {
    id: 'mac',
    name: 'M·A·C Cosmetics',
    category: {
      en: 'Bridal Skin Finish',
      as: 'ব্ৰাইডেল মেকআপ',
      hi: 'ब्राइडल मेकअप',
    },
  },
  {
    id: 'dyson',
    name: 'Dyson Professional',
    category: {
      en: 'Precision Styling Tools',
      as: 'প্ৰিচিজন ষ্টাইলিং',
      hi: 'प्रिसिजन स्टाइलिंग',
    },
  },
];

export const SALON_IMAGES = {
  heroInterior: '/src/assets/images/hero_salon_interior_1796719770717.jpg',
  heroColor: '/src/assets/images/hero_color_artistry_1796719773119.jpg',
  heroRitual: '/src/assets/images/hero_ritual_atelier_1796719772642.jpg',
  hairSculpt: '/src/assets/images/service_hair_sculpt_1796719771172.jpg',
  bridalElegance: '/src/assets/images/service_bridal_elegance_1796719771635.jpg',
  productsRitual: '/src/assets/images/atelier_products_ritual_1796719773284.jpg',
} as const;

export const SALON_INSTAGRAM_URL = 'https://www.instagram.com/dcolornation/';

export const STYLISTS: Stylist[] = [
  {
    id: 'ananya',
    name: 'Ananya Das',
    role: {
      en: 'Creative Color Director',
      as: 'সৃজনশীল ৰং পৰিচালক',
      hi: 'क्रिएटिव कलर डायरेक्टर',
    },
    specialty: {
      en: 'L’Oréal Dimensional Balayage & Gloss',
      as: 'ল’ৰিয়েল ডাইমেনশ্যনেল বালায়েজ আৰু গ্ল’ছ',
      hi: 'लोरियल डाइमेंशनल बालायाज एवं ग्लॉस',
    },
    experienceYears: 9,
  },
  {
    id: 'rohan',
    name: 'Rohan Kalita',
    role: {
      en: 'Master Hair Architect',
      as: 'মুখ্য হেয়াৰ আৰ্কিটেক্ট',
      hi: 'मास्टर हेयर आर्किटेक्ट',
    },
    specialty: {
      en: 'Precision Cuts & Bespoke Men’s Grooming',
      as: 'সূক্ষ্ম হেয়াৰকাট আৰু পুৰুষৰ গ্ৰুমিং',
      hi: 'प्रिसिजन कट्स एवं मेंस ग्रूमिंग',
    },
    experienceYears: 8,
  },
  {
    id: 'meera',
    name: 'Meera Sharma',
    role: {
      en: 'Bridal & Skin Specialist',
      as: 'ব্ৰাইডেল আৰু ছাল বিশেষজ্ঞ',
      hi: 'ब्राइडल एवं स्किन विशेषज्ञ',
    },
    specialty: {
      en: 'Modern Assamese Bridal & Radiance Facials',
      as: 'আধুনিক অসমীয়া কইনা সাজ আৰু ফেচিয়েল',
      hi: 'मॉडर्न असमिया ब्राइडल और रेडियंस फेशियल',
    },
    experienceYears: 10,
  },
  {
    id: 'kabir',
    name: 'Kabir Borah',
    role: {
      en: 'Senior Ritual Therapist',
      as: 'জ্যেষ্ঠ হেয়াৰ স্পা থেৰাপিষ্ট',
      hi: 'सीनियर रिचुअल थेरेपिस्ट',
    },
    specialty: {
      en: 'Keratin Therapy & Botanical Scalp Recovery',
      as: 'কেৰাটিন থেৰাপী আৰু স্কাল্প ৰিক’ভাৰী',
      hi: 'केराटिन थेरेपी और बॉटनिकल स्कैल्प केयर',
    },
    experienceYears: 7,
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'architectural-haircut',
    number: '01',
    category: 'hair',
    name: {
      en: 'Architectural Haircut & Silk Blowout',
      as: 'আৰ্কিটেকচাৰেল হেয়াৰকাট আৰু ছিল্ক ব্ল’-আউট',
      hi: 'आर्किटेक्चरल हेयरकट और सिल्क ब्लो-आउट',
    },
    description: {
      en: 'Bespoke consultation, scalp cleanse, tailored dry-and-wet sculptural cut, and luminous round-brush finish engineered to hold its movement effortlessly.',
      as: 'আপোনাৰ মুখৰ গঢ় অনুসৰি বিশেষজ্ঞ পৰামৰ্শ, মৃদু স্কাল্প ক্লিনজিং, সূক্ষ্ম হেয়াৰকাট আৰু দীৰ্ঘস্থায়ী উজ্জ্বল ব্ল’-আউট ফিনিছ।',
      hi: 'चेहरे की बनावट के अनुसार व्यक्तिगत परामर्श, जेंटल स्कैल्प क्लींजिंग, सटीक लेयर्ड कट और सहज चमकदार ब्लो-आउट फिनिश।',
    },
    durationMin: 60,
    priceInr: 850,
    signature: true,
  },
  {
    id: 'gentleman-grooming',
    number: '02',
    category: 'hair',
    name: {
      en: 'Tailored Gentleman’s Cut & Hot-Towel Sculpt',
      as: 'পুৰুষৰ বিশেষ হেয়াৰকাট আৰু গৰম টাৱেল স্কাল্পট',
      hi: 'जेंटलमैन टेलर्ड कट और हॉट-टॉवेल स्कल्प्ट',
    },
    description: {
      en: 'Precision scissor-and-taper tailoring paired with botanical beard shaping, eucalyptus steam towel compression, and soothing scalp acupressure.',
      as: 'সূক্ষ্ম কেঁচী-টেপাৰ কাটিং, দাড়িৰ সুন্দৰ আকাৰ, ইউকেলিপ্টাছ গৰম টাৱেল থেৰাপী আৰু আৰামদায়ক মূৰৰ মালিচ।',
      hi: 'सटीक सिजर-एंड-टेपर हेयरकट, बियर्ड स्टाइलिंग, यूकेलिप्टस स्टीम टॉवेल थेरेपी और आरामदायक स्कैल्प मसाज।',
    },
    durationMin: 45,
    priceInr: 650,
  },
  {
    id: 'dimensional-balayage',
    number: '03',
    category: 'color',
    name: {
      en: 'L’Oréal Professionnel Dimensional Balayage',
      as: 'ল’ৰিয়েল প্ৰফেশ্যনেল ডাইমেনশ্যনেল বালায়েজ',
      hi: 'लोरियल प्रोफेशनल डाइमेंशनल बालायाज',
    },
    description: {
      en: 'Hand-painted sunlit ribbons formulated with bond-protecting L’Oréal Dia Light gloss for seamless grow-out and mirror-grade softness.',
      as: 'চুলিৰ স্বাভাৱিক গুণ ৰক্ষা কৰি হাতেৰে কৰা সূৰ্যৰশ্মিৰ দৰে উজ্জ্বল ৰং আৰু ল’ৰিয়েল ডায়া লাইট গ্ল’ছ ফিনিছ।',
      hi: 'बॉन्ड-प्रोटेक्टिंग लोरियल डाया लाइट ग्लॉस के साथ हाथ से की गई सॉफ्ट सन-किस्ड कलरिंग, जो बेहद प्राकृतिक ग्रो-आउट देती है।',
    },
    durationMin: 150,
    priceInr: 5500,
    signature: true,
  },
  {
    id: 'inoa-ammonia-free-color',
    number: '04',
    category: 'color',
    name: {
      en: 'iNOA Ammonia-Free Global Color & Gloss',
      as: 'আইন’আ এম’নিয়ামুক্ত গ্ল’বেল কালাৰ আৰু গ্ল’ছ',
      hi: 'आइनोआ अमोनिया-फ्री ग्लोबल कलर एवं ग्लॉस',
    },
    description: {
      en: 'Oil-powered, odorless global color delivering rich, multi-tonal depth and 100% luminous grey coverage while nourishing the scalp barrier.',
      as: 'তেল-ভিত্তিক আৰু গোন্ধহীন বিশ্বমানৰ হেয়াৰ কালাৰ, যিয়ে স্কাল্প সুৰক্ষিত ৰাখি চুলিত গভীৰ উজ্জ্বলতা আৰু সম্পূৰ্ণ কভাৰেজ দিয়ে।',
      hi: 'ऑयल-पावर्ड, गंधरहित ग्लोबल कलर जो स्कैल्प को पोषण देते हुए गहरा, चमकदार रंग और पूर्ण ग्रे कवरेज प्रदान करता है।',
    },
    durationMin: 90,
    priceInr: 3200,
  },
  {
    id: 'silk-keratin-infusion',
    number: '05',
    category: 'rituals',
    name: {
      en: 'Silk Keratin & Nanoplastia Alignment',
      as: 'ছিল্ক কেৰাটিন আৰু নেন’প্লাষ্টিয়া ট্ৰিটমেণ্ট',
      hi: 'सिल्क केराटिन और नैनोप्लास्टिया ट्रीटमेंट',
    },
    description: {
      en: 'Formaldehyde-free humidity-shielding infusion tailored for Assam’s climate—eliminating frizz while keeping natural volume and fluid movement.',
      as: 'অসমৰ আৰ্দ্ৰ বতৰৰ বাবে বিশেষভাৱে উপযোগী ফৰ্মেলডিহাইড-মুক্ত ট্ৰিটমেণ্ট, যিয়ে চুলিৰ ৰুক্ষতা আঁতৰাই স্বাভাৱিক কোমলতা ঘূৰাই আনে।',
      hi: 'असम के मौसम के अनुकूल फॉर्मल्डिहाइड-मुक्त ट्रीटमेंट, जो प्राकृतिक वॉल्यूम बनाए रखते हुए फ्रिज को दूर कर रेशमी चमक देता है।',
    },
    durationMin: 150,
    priceInr: 4800,
    signature: true,
  },
  {
    id: 'botanical-scalp-ritual',
    number: '06',
    category: 'rituals',
    name: {
      en: 'L’Oréal Absolut Repair & Botanical Hair Spa',
      as: 'ল’ৰিয়েল এবছলিউট ৰিপেয়াৰ আৰু বটানিকেল হেয়াৰ স্পা',
      hi: 'लोरियल एब्सोल्यूट रिपेयर और बॉटनिकल हेयर स्पा',
    },
    description: {
      en: 'Restorative lipid ampoule therapy, micro-mist hydration, and 25-minute rhythmic meridian scalp massage in our quiet stone sanctuary.',
      as: 'ক্ষতিগ্ৰস্ত চুলি পুনৰুজ্জীৱিত কৰিবলৈ লিপিড এম্পিউল থেৰাপী, মাইক্ৰ’-মিষ্ট হাইড্ৰেচন আৰু ২৫ মিনিটৰ গভীৰ স্কাল্প মালিচ।',
      hi: 'लिपिड एम्प्यूल थेरेपी, माइक्रो-मिस्ट हाइड्रेशन और हमारे शांत स्टोन सैंक्चुअरी में 25 मिनट का आरामदायक स्कैल्प मसाज।',
    },
    durationMin: 75,
    priceInr: 1850,
  },
  {
    id: 'luminous-skin-ritual',
    number: '07',
    category: 'rituals',
    name: {
      en: 'Cellular Radiance & Barrier Renewal Facial',
      as: 'চেলুলাৰ ৰেডিয়েন্স আৰু ছাল সজীৱকৰণ ফেচিয়েল',
      hi: 'सेलुलर रेडियंस और बैरियर रिन्यूअल फेशियल',
    },
    description: {
      en: 'Lymphatic facial sculpting, gentle enzymatic exfoliation, and hydrating botanical masks designed for calm, translucent, glass-skin radiance.',
      as: 'লিম্ফেটিক ফেচিয়েল স্কাল্পটিং, মৃদু এক্সফ’লিয়েচন আৰু হাইড্ৰেটিং বটানিকেল মাস্কৰ জৰিয়তে ছালৰ স্বাভাৱিক উজ্জ্বলতা বৃদ্ধি।',
      hi: 'लिम्फैटिक फेशियल स्कल्प्टिंग, सौम्य एक्सफोलिएशन और बॉटनिकल मास्क के साथ शांत, दमकती और निखरी त्वचा के लिए।',
    },
    durationMin: 75,
    priceInr: 2400,
  },
  {
    id: 'bespoke-bridal-atelier',
    number: '08',
    category: 'bridal',
    name: {
      en: 'Bespoke Bridal Couture Hair & Soft-Glam Makeup',
      as: 'কইনাৰ বিশেষ হেয়াৰ ষ্টাইল আৰু চফ্ট-গ্লেম মেকআপ',
      hi: 'बेस्पोक ब्राइडल हेयर और सॉफ्ट-ग्लैम मेकअप',
    },
    description: {
      en: 'Editorial skin-first bridal artistry celebrating Assamese mekhela chador and timeless Indian silhouettes, complete with fresh floral chignon work and private trial.',
      as: 'অসমীয়া মেখেলা-চাদৰ আৰু পৰম্পৰাগত সাজৰ সৈতে খাপ খোৱা ছাল-অনুকূল আধুনিক কইনা মেকআপ, সতেজ ফুলৰ খোপা আৰু ব্যক্তিগত ট্ৰায়েল।',
      hi: 'असमिया मेखला चादर और पारंपरिक भारतीय परिधानों के अनुरूप स्किन-फर्स्ट ब्राइडल मेकअप, ताजे फूलों का जूड़ा और निजी ट्रायल।',
    },
    durationMin: 180,
    priceInr: 14500,
    signature: true,
  },
  {
    id: 'occasion-draping-glam',
    number: '09',
    category: 'bridal',
    name: {
      en: 'Reception & Festive Editorial Styling',
      as: 'অভ্যৰ্থনা আৰু উৎসৱৰ বিশেষ ষ্টাইলিং',
      hi: 'रिसेप्शन और फेस्टिव एडिटोरियल स्टाइलिंग',
    },
    description: {
      en: 'Breathable HD soft-focus makeup, sculpted waves or minimalist bun styling, and precision silk pleating crafted to photograph effortlessly.',
      as: 'দীৰ্ঘস্থায়ী এইচ-ডি চফ্ট-ফ’কাচ মেকআপ, মাৰ্জিত হেয়াৰ ষ্টাইলিং আৰু সূক্ষ্ম শাড়ী বা মেখেলা ড্ৰেপিং।',
      hi: 'लंबे समय तक टिकने वाला ब्रीदेबल HD सॉफ्ट-फोकस मेकअप, एलिगेंट वेव्स या मिनिमलिस्ट बन और सटीक ड्रेपिंग।',
    },
    durationMin: 90,
    priceInr: 4500,
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gallery-balayage',
    src: SALON_IMAGES.heroColor,
    alt: {
      en: 'Luminous espresso and warm caramel dimensional balayage waves',
      as: 'উজ্জ্বল এছপ্ৰেছ’ আৰু কেৰামেল ডাইমেনশ্যনেল বালায়েজ চুলি',
      hi: 'चमकदार एस्प्रेसो और कैरामेल डाइमेंशनल बालायाज वेव्स',
    },
    caption: {
      en: 'Sunlit Caramel Balayage · Dia Light Gloss',
      as: 'কেৰামেল বালায়েজ · ডায়া লাইট গ্ল’ছ',
      hi: 'कैरामेल बालायाज · डाया लाइट ग्लॉस',
    },
    category: {
      en: 'Color Atelier',
      as: 'ৰং শিল্প',
      hi: 'कलर एटेलियर',
    },
  },
  {
    id: 'gallery-bridal',
    src: SALON_IMAGES.bridalElegance,
    alt: {
      en: 'Modern Assamese bridal styling with ivory silk and fresh jasmine',
      as: 'বগা মল্লিকা ফুল আৰু মুগা-পাটৰ সৈতে আধুনিক অসমীয়া কইনা সাজ',
      hi: 'आइवरी सिल्क और ताजे चमेली के फूलों के साथ आधुनिक असमिया ब्राइडल लुक',
    },
    caption: {
      en: 'Bridal Chignon · Skin-First Radiance',
      as: 'কইনাৰ খোপা · স্বাভাৱিক উজ্জ্বল মেকআপ',
      hi: 'ब्राइडल जूड़ा · नेचुरल स्किन रेडियंस',
    },
    category: {
      en: 'Bridal Couture',
      as: 'কইনা সাজ',
      hi: 'ब्राइडल कॉउचर',
    },
  },
  {
    id: 'gallery-sculpt',
    src: SALON_IMAGES.hairSculpt,
    alt: {
      en: 'Precision layered mirror-shine haircut in sunlit stone salon',
      as: 'সূক্ষ্ম লেয়াৰ্ড হেয়াৰকাট আৰু দাপোণৰ দৰে উজ্জ্বলতা',
      hi: 'प्रिसिजन लेयर्ड मिरर-शाइन हेयरकट',
    },
    caption: {
      en: 'Architectural Layers · Silk Blowout',
      as: 'আৰ্কিটেকচাৰেল লেয়াৰ্ছ · ছিল্ক ব্ল’-আউট',
      hi: 'आर्किटेक्चरल लेयर्स · सिल्क ब्लो-आउट',
    },
    category: {
      en: 'Hair Architecture',
      as: 'হেয়াৰ আৰ্কিটেকচাৰ',
      hi: 'हेयर आर्किटेक्चर',
    },
    objectPosition: 'object-right',
  },
  {
    id: 'gallery-ritual',
    src: SALON_IMAGES.productsRitual,
    alt: {
      en: 'Botanical hair elixirs and wooden comb on pale travertine stone',
      as: 'প্ৰাকৃতিক হেয়াৰ চেৰাম আৰু কাঠৰ ফণী',
      hi: 'ट्रैवर्टीन स्टोन पर बॉटनिकल हेयर सीरम और लकड़ी की कंघी',
    },
    caption: {
      en: 'Botanical Scalp & Lipid Infusions',
      as: 'বটানিকেল স্কাল্প আৰু লিপিড থেৰাপী',
      hi: 'बॉटनिकल स्कैल्प एवं लिपिड इन्फ्यूजन',
    },
    category: {
      en: 'Ritual Sanctuary',
      as: 'স্পা অনুশীলন',
      hi: 'रिचुअल सैंक्चुअरी',
    },
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 't1',
    author: 'Priyanka Barman',
    roleAndCity: {
      en: 'Architect · Bongaigaon',
      as: 'স্থপতিবিদ · বঙাইগাঁও',
      hi: 'आर्किटेक्ट · बोंगाईगांव',
    },
    serviceReceived: {
      en: 'Dimensional Balayage & Absolut Repair',
      as: 'ডাইমেনশ্যনেল বালায়েজ আৰু এবছলিউট ৰিপেয়াৰ',
      hi: 'डाइमेंशनल बालायाज और एब्सोल्यूट रिपेयर',
    },
    quote: {
      en: 'I used to travel to Guwahati for nuanced hair color. Ananya mapped my undertone with extraordinary patience—six months later the caramel blend has grown out without a single harsh line and my hair feels healthier than before.',
      as: 'আগতে ভাল হেয়াৰ কালাৰৰ বাবে মই গুৱাহাটীলৈ যাব লগা হৈছিল। অনন্যাই অতি ধৈৰ্যৰে মোৰ চুলিৰ ৰং বাছনি কৰিলে—ছয় মাহ পাছতো ৰংটো একেবাৰে স্বাভাৱিক হৈ আছে আৰু চুলি আগতকৈও কোমল।',
      hi: 'पहले अच्छे हेयर कलर के लिए मुझे गुवाहाटी जाना पड़ता था। अनन्या ने बड़े धैर्य से मेरा अंडरटोन चुना—छह महीने बाद भी कलर बेहद नेचुरल दिखता है और बाल पहले से ज्यादा स्वस्थ महसूस होते हैं।',
    },
    outcome: {
      en: '6-month seamless grow-out · Zero brassiness',
      as: '৬ মাহৰ নিখুঁত ৰং · শূন্য ৰুক্ষতা',
      hi: '6 महीने तक सहज ग्रो-आउट · कोई रूखापन नहीं',
    },
  },
  {
    id: 't2',
    author: 'Dr. Nibedita Choudhury',
    roleAndCity: {
      en: 'Dental Surgeon · Chapaguri',
      as: 'দন্ত চিকিৎসক · চাপাগুৰি',
      hi: 'डेंटल सर्जन · चापागुड़ी',
    },
    serviceReceived: {
      en: 'Bespoke Bridal Hair & Soft-Glam',
      as: 'কইনাৰ বিশেষ হেয়াৰ আৰু চফ্ট-গ্লেম মেকআপ',
      hi: 'बेस्पोक ब्राइडल हेयर एवं सॉफ्ट-ग्लैम',
    },
    quote: {
      en: 'For my wedding reception, I wanted skin that looked like my own—never heavy or cakey. Meera created a calm morning atmosphere and a translucent finish that stayed fresh through twelve hours of celebrations.',
      as: 'মোৰ বিয়াৰ অভ্যৰ্থনাত মই স্বাভাৱিক আৰু পাতল মেকআপ বিচাৰিছিলোঁ। মীৰাই অতি শান্ত পৰিৱেশত এনেকুৱা উজ্জ্বল সাজ দিলে যি ১২ ঘণ্টালৈকে সতেজ হৈ থাকিল।',
      hi: 'अपनी शादी के रिसेप्शन में मैं बेहद हल्का और प्राकृतिक मेकअप चाहती थी। मीरा ने इतना शांत अनुभव और निखरा हुआ फिनिश दिया जो 12 घंटे के समारोह में बिल्कुल तरोताजा रहा।',
    },
    outcome: {
      en: '12-hour breathable wear · Editorial finish',
      as: '১২ ঘণ্টা সতেজতা · মাৰ্জিত ফিনিছ',
      hi: '12 घंटे तक टिकाऊ · एडिटोरियल फिनिश',
    },
  },
  {
    id: 't3',
    author: 'Siddhartha Roy',
    roleAndCity: {
      en: 'Entrepreneur · New Bongaigaon',
      as: 'উদ্যোগী · নিউ বঙাইগাঁও',
      hi: 'उद्यमी · न्यू बोंगाईगांव',
    },
    serviceReceived: {
      en: 'Tailored Cut & Botanical Scalp Ritual',
      as: 'বিশেষ হেয়াৰকাট আৰু বটানিকেল স্কাল্প স্পা',
      hi: 'टेलर्ड कट और बॉटनिकल स्कैल्प रिचुअल',
    },
    quote: {
      en: 'Everything about D’ Color Nation feels unhurried and deeply hygienic. Booking online took thirty seconds, Rohan was ready the moment I stepped in, and the scalp ritual erased a full week of travel fatigue.',
      as: 'ডি’ কালাৰ নেশ্যনৰ শান্ত পৰিৱেশ আৰু পৰিষ্কাৰ-পৰিচ্ছন্নতা অতুলনীয়। অনলাইন বুকিং ৩০ ছেকেণ্ডতে সম্পন্ন হ’ল আৰু ৰোহনৰ সূক্ষ্ম কাম তথা স্কাল্প স্পাই গোটেই সপ্তাহৰ ভাগৰ আঁতৰালে।',
      hi: 'डी कलर नेशन का शांत माहौल और स्वच्छता बेमिसाल है। ऑनलाइन बुकिंग में तीस सेकंड लगे, रोहन समय पर तैयार थे, और स्कैल्प रिचुअल ने पूरे सप्ताह की थकान मिटा दी।',
    },
    outcome: {
      en: 'Zero wait time · Punctual real-time slot',
      as: 'অপেক্ষাবিহীন সেৱা · নিৰ্দিষ্ট সময়ত আৰম্ভ',
      hi: 'शून्य प्रतीक्षा समय · समय पर सेवा',
    },
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-products',
    question: {
      en: 'Which hair color and treatment formulations do you use?',
      as: 'আপোনালোকে কোনবোৰ হেয়াৰ কালাৰ আৰু ট্ৰিটমেণ্ট সামগ্ৰী ব্যৱহাৰ কৰে?',
      hi: 'आप किन हेयर कलर और ट्रीटमेंट उत्पादों का उपयोग करते हैं?',
    },
    answer: {
      en: 'As an authorized L’Oréal Professionnel partner salon in Bongaigaon, every color, gloss, and hair spa ritual uses authentic, sealed L’Oréal Professionnel Paris formulations—including ammonia-free iNOA, Dia Light, and Absolut Repair—paired with formaldehyde-free keratin systems.',
      as: 'বঙাইগাঁৱৰ অনুমোদিত ল’ৰিয়েল প্ৰফেশ্যনেল পাৰ্টনাৰ চেলুন হিচাপে আমি সম্পূৰ্ণ বিশুদ্ধ ল’ৰিয়েল প্ৰফেশ্যনেল পেৰিছৰ সামগ্ৰী—যেনে এম’নিয়ামুক্ত আইন’আ, ডায়া লাইট আৰু এবছলিউট ৰিপেয়াৰ—তথা ফৰ্মেলডিহাইড-মুক্ত কেৰাটিন ব্যৱহাৰ কৰোঁ।',
      hi: 'बोंगाईगांव में अधिकृत लोरियल प्रोफेशनल पार्टनर सैलून के रूप में, हम प्रत्येक कलर और स्पा में प्रामाणिक लोरियल प्रोफेशनल पेरिस उत्पाद—जैसे अमोनिया-फ्री आइनोआ, डाया लाइट, एब्सोल्यूट रिपेयर और फॉर्मल्डिहाइड-मुक्त केराटिन—का उपयोग करते हैं।',
    },
  },
  {
    id: 'faq-realtime',
    question: {
      en: 'How does real-time appointment availability work?',
      as: 'ৰিয়েল-টাইম এপইণ্টমেণ্ট উপলব্ধতা কেনেকৈ কাম কৰে?',
      hi: 'रियल-टाइम अपॉइंटमेंट उपलब्धता कैसे काम करती है?',
    },
    answer: {
      en: 'Our online booking desk syncs live with our studio calendar. The moment you reserve a date, stylist, and hour, that slot is locked exclusively for you in real time so double-bookings never happen and your stylist is prepared before you arrive.',
      as: 'আমাৰ অনলাইন বুকিং ব্যৱস্থা চেলুনৰ কেলেণ্ডাৰৰ সৈতে পোনপটীয়াকৈ সংযুক্ত। আপুনি তাৰিখ, ষ্টাইলিষ্ট আৰু সময় বুক কৰাৰ লগে লগে সেই সময়খিনি কেৱল আপোনাৰ বাবে সংৰক্ষিত হয়।',
      hi: 'हमारा ऑनलाइन बुकिंग डेस्क स्टूडियो कैलेंडर के साथ लाइव सिंक रहता है। जैसे ही आप तारीख, स्टाइलिस्ट और समय चुनते हैं, वह स्लॉट तुरंत आपके लिए लॉक हो जाता है ताकि कभी डबल-बुकिंग न हो।',
    },
  },
  {
    id: 'faq-bridal',
    question: {
      en: 'How far in advance should I reserve bridal hair and makeup?',
      as: 'কইনাৰ মেকআপ আৰু হেয়াৰ ষ্টাইলিঙৰ বাবে কিমান দিন আগতে বুকিং কৰা উচিত?',
      hi: 'ब्राइडल हेयर और मेकअप की बुकिंग कितने समय पहले करनी चाहिए?',
    },
    answer: {
      en: 'During peak Assam wedding seasons (November–March and April–May), we recommend booking 4 to 8 weeks ahead. Every bridal booking includes a calm consultation to align your skin prep, drape silhouette, and fresh floral styling.',
      as: 'অসমৰ বিয়াৰ বতৰত (নৱেম্বৰ–মাৰ্চ আৰু এপ্ৰিল–মে’) ৪ৰ পৰা ৮ সপ্তাহ আগতে বুকিং কৰাটো উত্তম। প্ৰতিটো ব্ৰাইডেল বুকিঙত ছালৰ প্ৰস্তুতি আৰু সাজ-পোছাকৰ পৰামৰ্শ অন্তৰ্ভুক্ত থাকে।',
      hi: 'असम के प्रमुख वेडिंग सीजन (नवंबर–मार्च और अप्रैल–मई) में हम 4 से 8 सप्ताह पहले बुकिंग की सलाह देते हैं। हर ब्राइडल बुकिंग में स्किन प्रेप और स्टाइलिंग परामर्श शामिल होता है।',
    },
  },
  {
    id: 'faq-unisex',
    question: {
      en: 'Is D’ Color Nation a unisex salon, and are walk-ins welcome?',
      as: 'ডি’ কালাৰ নেশ্যন মহিলা আৰু পুৰুষ উভয়ৰে বাবে নেকি, আৰু আগতীয়া বুকিং অবিহনে আহিব পাৰিনে?',
      hi: 'क्या डी कलर नेशन एक यूनिसेक्स सैलून है, और क्या वॉक-इन की सुविधा है?',
    },
    answer: {
      en: 'Yes—we welcome both women and men with dedicated hair architecture, color artistry, grooming, and private spa stations. Walk-ins are warmly welcomed whenever a chair is free, though booking online guarantees zero waiting time.',
      as: 'হয়—মহিলা আৰু পুৰুষ উভয়ৰে বাবে আমাৰ সুকীয়া হেয়াৰ, কালাৰ, গ্ৰুমিং আৰু স্পা সুবিধা আছে। আসন খালী থাকিলে পোনপটীয়াকৈ আহিব পাৰে, কিন্তু অনলাইন বুকিং কৰিলে কোনো অপেক্ষা কৰিব নালাগে।',
      hi: 'हाँ—हम महिलाओं और पुरुषों दोनों का स्वागत करते हैं और समर्पित हेयर, कलर, ग्रूमिंग व निजी स्पा स्टेशन प्रदान करते हैं। स्लॉट खाली होने पर वॉक-इन संभव है, पर ऑनलाइन बुकिंग से प्रतीक्षा नहीं करनी पड़ती।',
    },
  },
  {
    id: 'faq-reschedule',
    question: {
      en: 'Can I reschedule or modify my appointment via WhatsApp?',
      as: 'মই হোৱাটছএপৰ জৰিয়তে মোৰ এপইণ্টমেণ্টৰ সময় সলনি কৰিব পাৰিমনে?',
      hi: 'क्या मैं व्हाट्सएप के माध्यम से अपना अपॉइंटमेंट रीशेड्यूल कर सकता/सकती हूँ?',
    },
    answer: {
      en: 'Certainly. Tap the WhatsApp concierge button at the bottom right with your booking reference (e.g. DCN-XXXXXX) at least 3 hours prior to your visit, and our front desk will smoothly adjust your slot at no extra charge.',
      as: 'নিশ্চয়। আপোনাৰ এপইণ্টমেণ্টৰ অন্ততঃ ৩ ঘণ্টা আগতে তলৰ সোঁফালে থকা হোৱাটছএপ বুটামত টিপি আপোনাৰ বুকিং নম্বৰ জনালে আমাৰ ডেস্কৰ পৰা বিনামূলীয়াকৈ সময় সলনি কৰি দিয়া হ’ব।',
      hi: 'निश्चित रूप से। अपने विजिट से कम से कम 3 घंटे पहले दाईं ओर नीचे दिए गए व्हाट्सएप बटन पर अपना बुकिंग रेफरेंस साझा करें, और हमारा फ्रंट डेस्क बिना किसी अतिरिक्त शुल्क के समय बदल देगा।',
    },
  },
];
