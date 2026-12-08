import type { Language } from '../types/salon';

export interface SiteCopy {
  brandName: string;
  loaderTagline: string;
  nav: {
    story: string;
    services: string;
    gallery: string;
    testimonials: string;
    faq: string;
    bookCta: string;
    menuLabel: string;
    closeMenuLabel: string;
    languageLabel: string;
  };
  hero: {
    eyebrow: string;
    headline: string;
    subheadline: string;
    primaryCta: string;
    secondaryCta: string;
    hoursLabel: string;
    hoursValue: string;
    locationLabel: string;
    locationValue: string;
    partnerLabel: string;
    partnerValue: string;
    videoPause: string;
    videoPlay: string;
  };
  story: {
    kicker: string;
    heading: string;
    paragraphOne: string;
    paragraphTwo: string;
    metrics: {
      value: string;
      label: string;
    }[];
    quote: string;
    quoteCaption: string;
  };
  services: {
    kicker: string;
    heading: string;
    subtitle: string;
    categories: {
      all: string;
      hair: string;
      color: string;
      rituals: string;
      bridal: string;
    };
    signatureLabel: string;
    minutesSuffix: string;
    startingFrom: string;
    reserveAction: string;
    selectedAction: string;
  };
  brands: {
    label: string;
  };
  gallery: {
    kicker: string;
    heading: string;
    subtitle: string;
    instagramCta: string;
  };
  booking: {
    kicker: string;
    heading: string;
    subtitle: string;
    stepService: string;
    selectServicesPlaceholder: string;
    servicesSelectedSuffix: string;
    doneSelecting: string;
    removeServiceLabel: string;
    totalDurationLabel: string;
    stepStylist: string;
    stepDate: string;
    stepTime: string;
    stepDetails: string;
    liveStatusLabel: string;
    liveSlotsOpen: string;
    slotAvailable: string;
    slotBooked: string;
    slotPast: string;
    noSlotsLeft: string;
    fieldName: string;
    fieldNamePlaceholder: string;
    fieldPhone: string;
    fieldPhonePlaceholder: string;
    fieldEmail: string;
    fieldEmailPlaceholder: string;
    fieldNotes: string;
    fieldNotesPlaceholder: string;
    submitCta: string;
    submittingCta: string;
    summaryTitle: string;
    summaryService: string;
    summaryStylist: string;
    summaryDate: string;
    summaryTime: string;
    summaryEstimate: string;
    selectSlotHint: string;
    confirmedTitle: string;
    confirmedSubtitle: string;
    referenceLabel: string;
    bookAnother: string;
    confirmOnWhatsApp: string;
    slotTakenError: string;
    genericError: string;
    accountBarSignedOut: string;
    signInGoogle: string;
    signOut: string;
    myBookingsTitle: string;
    noPastBookings: string;
    cancelBooking: string;
    statusConfirmed: string;
    statusCancelled: string;
    statusCompleted: string;
    validation: {
      required_service: string;
      required_stylist: string;
      required_date: string;
      required_slot: string;
      invalid_name: string;
      invalid_phone: string;
      invalid_email: string;
      notes_too_long: string;
    };
  };
  testimonials: {
    kicker: string;
    heading: string;
    subtitle: string;
  };
  faq: {
    kicker: string;
    heading: string;
    subtitle: string;
    stillHaveQuestions: string;
    conciergeCta: string;
  };
  footer: {
    tagline: string;
    visitHeading: string;
    addressLine1: string;
    addressLine2: string;
    hoursHeading: string;
    hoursDetail: string;
    connectHeading: string;
    instagramLabel: string;
    whatsappLabel: string;
    copyright: string;
  };
  whatsapp: {
    floatingLabel: string;
    ariaLabel: string;
    defaultMessage: string;
  };
}

export const TRANSLATIONS: Record<Language, SiteCopy> = {
  en: {
    brandName: "D' Color Nation",
    loaderTagline: 'Hair Architecture · Color Atelier · Bongaigaon',
    nav: {
      story: 'Atelier',
      services: 'Services',
      gallery: 'Lookbook',
      testimonials: 'Reviews',
      faq: 'FAQ',
      bookCta: 'Book an Appointment',
      menuLabel: 'Open navigation menu',
      closeMenuLabel: 'Close navigation menu',
      languageLabel: 'Select language',
    },
    hero: {
      eyebrow: "L'Oréal Professionnel Partner Salon · Chapaguri Road, Bongaigaon",
      headline: 'Quiet luxury for luminous hair and timeless craft.',
      subheadline:
        'An architectural hair, color, and beauty sanctuary where bespoke L’Oréal Professionnel artistry meets unhurried personal care.',
      primaryCta: 'Book an Appointment',
      secondaryCta: 'Explore Services',
      hoursLabel: 'Studio Hours',
      hoursValue: 'Daily · 9:30 AM – 8:00 PM',
      locationLabel: 'Address',
      locationValue: 'Sri Shyam Market, Chapaguri Rd',
      partnerLabel: 'Formulations',
      partnerValue: "L'Oréal Professionnel Paris",
      videoPause: 'Pause ambient film',
      videoPlay: 'Play ambient film',
    },
    story: {
      kicker: 'The Philosophy',
      heading: 'Designed for calm, precision, and hair that looks effortless every day.',
      paragraphOne:
        'At D’ Color Nation, luxury is never loud. Every visit begins with an unhurried diagnostic conversation—studying your natural texture, skin undertone, and Assam’s climate before a single scissor or color brush touches your hair.',
      paragraphTwo:
        'Our sunlit studio on Chapaguri Road pairs internationally calibrated L’Oréal Professionnel techniques with botanical scalp rituals, ensuring you step out with weightless movement and enduring shine.',
      metrics: [
        { value: '100%', label: "Authentic L'Oréal Professionnel formulations" },
        { value: '4', label: 'Dedicated senior stylists & bridal specialists' },
        { value: '0 min', label: 'Wait time with real-time slot reservations' },
      ],
      quote:
        'Great hair should never feel over-styled. It should move with natural light and belong unmistakably to you.',
      quoteCaption: "D' Color Nation Studio Manifesto",
    },
    services: {
      kicker: 'Curated Menu',
      heading: 'Services crafted with measured precision.',
      subtitle:
        'Transparent starting prices and unhurried session durations. Select any service to pre-fill your live appointment booking.',
      categories: {
        all: 'All Services',
        hair: 'Hair Architecture',
        color: 'Color Atelier',
        rituals: 'Spa & Skin Rituals',
        bridal: 'Bridal Couture',
      },
      signatureLabel: 'Signature',
      minutesSuffix: 'min',
      startingFrom: 'From',
      reserveAction: 'Reserve',
      selectedAction: 'Added',
    },
    brands: {
      label: 'Trusted Shampoos, Creams & Professional Formulations',
    },
    gallery: {
      kicker: 'The Lookbook',
      heading: 'Recent artistry from the studio floor.',
      subtitle:
        'Natural window light, multidimensional gloss, and serene bridal silhouettes—curated from our daily work at @dcolornation.',
      instagramCta: 'Follow @dcolornation on Instagram',
    },
    booking: {
      kicker: 'Live Reservations',
      heading: 'Book an appointment in real time.',
      subtitle:
        'View live chair availability by stylist and date. Once confirmed, your hour is reserved exclusively for you with zero double-booking.',
      stepService: '01. Select Services (Choose one or more)',
      selectServicesPlaceholder: 'Choose one or more services...',
      servicesSelectedSuffix: 'selected',
      doneSelecting: 'Done',
      removeServiceLabel: 'Remove',
      totalDurationLabel: 'Estimated Duration',
      stepStylist: '02. Choose Specialist',
      stepDate: '03. Select Date',
      stepTime: '04. Real-Time Slot Availability',
      stepDetails: '05. Guest Details',
      liveStatusLabel: 'Live studio calendar',
      liveSlotsOpen: 'slots available',
      slotAvailable: 'Open',
      slotBooked: 'Booked',
      slotPast: 'Closed',
      noSlotsLeft: 'All slots for this specialist on this date are booked. Try another date or stylist.',
      fieldName: 'Full Name',
      fieldNamePlaceholder: 'e.g. Priyanka Barman',
      fieldPhone: 'Phone / WhatsApp Number',
      fieldPhonePlaceholder: '+91 98640 00000',
      fieldEmail: 'Email Address',
      fieldEmailPlaceholder: 'you@example.com',
      fieldNotes: 'Hair History or Preferences (Optional)',
      fieldNotesPlaceholder: 'Share color inspiration, hair length, or bridal trial notes...',
      submitCta: 'Confirm Appointment',
      submittingCta: 'Locking Your Slot...',
      summaryTitle: 'Reservation Summary',
      summaryService: 'Service',
      summaryStylist: 'Specialist',
      summaryDate: 'Date',
      summaryTime: 'Time',
      summaryEstimate: 'Indicative Price',
      selectSlotHint: 'Select an available time slot above to continue.',
      confirmedTitle: 'Your appointment is confirmed.',
      confirmedSubtitle:
        'Your chair has been reserved in real time. We look forward to welcoming you at Chapaguri Road.',
      referenceLabel: 'Booking Reference',
      bookAnother: 'Book Another Visit',
      confirmOnWhatsApp: 'Send Confirmation to WhatsApp',
      slotTakenError:
        'That time slot was just reserved by another guest. Please select another available slot.',
      genericError: 'We could not complete your reservation. Please verify your details and try again.',
      accountBarSignedOut: 'Have a Google account? Sign in to track or cancel your upcoming visits.',
      signInGoogle: 'Sign in with Google',
      signOut: 'Sign Out',
      myBookingsTitle: 'Your Upcoming & Recent Appointments',
      noPastBookings: 'You have not booked any appointments under this account yet.',
      cancelBooking: 'Cancel Visit',
      statusConfirmed: 'Confirmed',
      statusCancelled: 'Cancelled',
      statusCompleted: 'Completed',
      validation: {
        required_service: 'Please choose a service.',
        required_stylist: 'Please choose a specialist.',
        required_date: 'Please select a valid date.',
        required_slot: 'Please choose an available time slot.',
        invalid_name: 'Please enter your full name (at least 2 characters).',
        invalid_phone: 'Please enter a valid 10-digit phone or WhatsApp number.',
        invalid_email: 'Please enter a valid email address.',
        notes_too_long: 'Notes must be 400 characters or fewer.',
      },
    },
    testimonials: {
      kicker: 'Client Voices',
      heading: 'Trusted by discerning guests across Bongaigaon and Assam.',
      subtitle:
        'Real stories from guests who value quiet craft, punctual scheduling, and enduring hair health.',
    },
    faq: {
      kicker: 'Essential Details',
      heading: 'Frequently asked questions.',
      subtitle:
        'Everything you need to know before your visit—from L’Oréal Professionnel formulations to bridal timelines.',
      stillHaveQuestions: 'Prefer a personal consultation before booking?',
      conciergeCta: 'Message our WhatsApp Desk',
    },
    footer: {
      tagline:
        'Architectural hair, L’Oréal Professionnel color artistry, and restorative beauty rituals in Bongaigaon, Assam.',
      visitHeading: 'Visit the Studio',
      addressLine1: '1st Floor, Sri Shyam Market, Chapaguri Road',
      addressLine2: 'Near Bajaj Finserv, Bongaigaon, Assam 783380',
      hoursHeading: 'Opening Hours',
      hoursDetail: 'Monday – Sunday · 9:30 AM – 8:00 PM',
      connectHeading: 'Connect',
      instagramLabel: 'Instagram @dcolornation',
      whatsappLabel: 'WhatsApp Concierge',
      copyright: "D' Color Nation Salon. All rights reserved.",
    },
    whatsapp: {
      floatingLabel: 'WhatsApp',
      ariaLabel: "Chat with D' Color Nation on WhatsApp",
      defaultMessage:
        "Hello D' Color Nation! I would like to inquire about an appointment at your Chapaguri Road salon.",
    },
  },

  as: {
    brandName: "ডি' কালাৰ নেশ্যন",
    loaderTagline: 'হেয়াৰ আৰ্কিটেকচাৰ · কালাৰ এটেলিয়াৰ · বঙাইগাঁও',
    nav: {
      story: 'আমাৰ বিষয়ে',
      services: 'সেৱাসমূহ',
      gallery: 'লুকবুক',
      testimonials: 'মতামত',
      faq: 'প্ৰশ্নোত্তৰ',
      bookCta: 'এপইণ্টমেণ্ট বুক কৰক',
      menuLabel: 'নেভিগেচন মেনু খোলক',
      closeMenuLabel: 'নেভিগেচন মেনু বন্ধ কৰক',
      languageLabel: 'ভাষা বাছনি কৰক',
    },
    hero: {
      eyebrow: 'ল’ৰিয়েল প্ৰফেশ্যনেল পাৰ্টনাৰ চেলুন · চাপাগুৰি ৰোড, বঙাইগাঁও',
      headline: 'উজ্জ্বল চুলি আৰু নিখুঁত শিল্পৰ শান্ত বিলাসিতা।',
      subheadline:
        'বঙাইগাঁৱৰ এক মাৰ্জিত হেয়াৰ, কালাৰ আৰু বিউটি ষ্টুডিঅ’, য’ত ল’ৰিয়েল প্ৰফেশ্যনেল দক্ষতা আৰু আন্তৰিক যত্নৰ মেলবন্ধন ঘটে।',
      primaryCta: 'এপইণ্টমেণ্ট বুক কৰক',
      secondaryCta: 'সেৱাসমূহ চাওক',
      hoursLabel: 'খোলাৰ সময়',
      hoursValue: 'প্ৰতিদিনে · পুৱা ৯:৩০ – নিশা ৮:০০',
      locationLabel: 'ঠিকনা',
      locationValue: 'শ্ৰী শ্যাম মাৰ্কেট, চাপাগুৰি ৰোড',
      partnerLabel: 'বিশ্বস্ত সামগ্ৰী',
      partnerValue: 'ল’ৰিয়েল প্ৰফেশ্যনেল পেৰিছ',
      videoPause: 'ভিডিঅ’ বিৰতি দিয়ক',
      videoPlay: 'ভিডিঅ’ চলাওক',
    },
    story: {
      kicker: 'আমাৰ দৰ্শন',
      heading: 'শান্ত পৰিৱেশ, সূক্ষ্ম দক্ষতা আৰু স্বাভাৱিক সৌন্দৰ্যৰ অনুশীলন।',
      paragraphOne:
        'ডি’ কালাৰ নেশ্যনত প্ৰতিটো সেৱা আৰম্ভ হয় এক শান্ত পৰামৰ্শৰে—চুলিৰ গঠন, ছালৰ ৰং আৰু অসমৰ বতৰৰ সৈতে খাপ খোৱাকৈ আমাৰ বিশেষজ্ঞসকলে আপোনাৰ বাবে উপযুক্ত ষ্টাইল নিৰ্ধাৰণ কৰে।',
      paragraphTwo:
        'চাপাগুৰি ৰোডত অৱস্থিত আমাৰ ৰ’দঘাই ষ্টুডিঅ’ত আন্তঃৰাষ্ট্ৰীয় মানদণ্ডৰ ল’ৰিয়েল প্ৰফেশ্যনেল কৌশল আৰু বটানিকেল স্পা থেৰাপীৰ জৰিয়তে আপোনাৰ চুলিক কোমলতা আৰু দীৰ্ঘস্থায়ী উজ্জ্বলতা প্ৰদান কৰা হয়।',
      metrics: [
        { value: '১০০%', label: 'বিশুদ্ধ ল’ৰিয়েল প্ৰফেশ্যনেল সামগ্ৰী' },
        { value: '৪ গৰাকী', label: 'অভিজ্ঞ জ্যেষ্ঠ ষ্টাইলিষ্ট আৰু ব্ৰাইডেল বিশেষজ্ঞ' },
        { value: '০ মিনিট', label: 'ৰিয়েল-টাইম বুকিঙৰ সৈতে অপেক্ষাবিহীন সেৱা' },
      ],
      quote:
        'সুন্দৰ চুলি কেতিয়াও কৃত্ৰিম যেন নালাগে—ই স্বাভাৱিক পোহৰত জিলিকি উঠে আৰু আপোনাৰ ব্যক্তিত্বক অনন্য কৰি তোলে।',
      quoteCaption: "ডি' কালাৰ নেশ্যন ষ্টুডিঅ' দৰ্শন",
    },
    services: {
      kicker: 'সেৱাৰ তালিকা',
      heading: 'সূক্ষ্ম যত্নৰে সজোৱা আমাৰ বিশেষ সেৱাসমূহ।',
      subtitle:
        'স্বচ্ছ মূল্য আৰু পৰ্যাপ্ত সময়ৰ সৈতে প্ৰতিটো সেৱা। যিকোনো সেৱা বাছনি কৰি লগে লগে লাইভ বুকিং কৰক।',
      categories: {
        all: 'সকলো সেৱা',
        hair: 'হেয়াৰ ষ্টাইলিং',
        color: 'হেয়াৰ কালাৰ',
        rituals: 'স্পা আৰু ছালৰ যত্ন',
        bridal: 'কইনা সাজ',
      },
      signatureLabel: 'বিশেষ',
      minutesSuffix: 'মিনিট',
      startingFrom: 'আৰম্ভণি',
      reserveAction: 'বুক কৰক',
      selectedAction: 'বাছনি হ’ল',
    },
    brands: {
      label: 'আমাৰ বিশ্বস্ত চেম্পু, ক্ৰীম আৰু প্ৰফেশ্যনেল ব্ৰেণ্ডসমূহ',
    },
    gallery: {
      kicker: 'লুকবুক',
      heading: 'আমাৰ ষ্টুডিঅ’ৰ শেহতীয়া শিল্পকৰ্ম।',
      subtitle:
        'প্ৰাকৃতিক পোহৰত জিলিকা ডাইমেনশ্যনেল কালাৰ আৰু মাৰ্জিত অসমীয়া কইনা সাজ—আমাৰ @dcolornation ইনষ্টাগ্ৰামৰ পৰা নিৰ্বাচিত।',
      instagramCta: 'ইনষ্টাগ্ৰামত @dcolornation ফ’ল’ কৰক',
    },
    booking: {
      kicker: 'লাইভ বুকিং',
      heading: 'ৰিয়েল-টাইমত আপোনাৰ এপইণ্টমেণ্ট বুক কৰক।',
      subtitle:
        'ষ্টাইলিষ্ট আৰু তাৰিখ অনুসৰি খালী সময় লগে লগে চাওক। বুকিং নিশ্চিত হোৱাৰ লগে লগে সেই সময়খিনি কেৱল আপোনাৰ বাবে সংৰক্ষিত হ’ব।',
      stepService: '০১. সেৱাসমূহ বাছনি কৰক (একাধিক বাছনি কৰিব পাৰে)',
      selectServicesPlaceholder: 'এটা বা একাধিক সেৱা বাছনি কৰক...',
      servicesSelectedSuffix: 'টা বাছনি কৰা হৈছে',
      doneSelecting: 'সম্পন্ন',
      removeServiceLabel: 'আঁতৰাওক',
      totalDurationLabel: 'আনুমানিক মুঠ সময়',
      stepStylist: '০২. বিশেষজ্ঞ বাছনি কৰক',
      stepDate: '০৩. তাৰিখ বাছনি কৰক',
      stepTime: '০৪. ৰিয়েল-টাইম খালী সময়',
      stepDetails: '০৫. আপোনাৰ তথ্য দিয়ক',
      liveStatusLabel: 'লাইভ ষ্টুডিঅ’ কেলেণ্ডাৰ',
      liveSlotsOpen: 'টা সময় খালী আছে',
      slotAvailable: 'খালী',
      slotBooked: 'বুক হ’ল',
      slotPast: 'সমাপ্ত',
      noSlotsLeft: 'এই তাৰিখত এইগৰাকী বিশেষজ্ঞৰ সকলো সময় বুক হৈছে। অনুগ্ৰহ কৰি অন্য তাৰিখ বা ষ্টাইলিষ্ট বাছনি কৰক।',
      fieldName: 'সম্পূৰ্ণ নাম',
      fieldNamePlaceholder: 'যেনে— প্ৰিয়ংকা বৰ্মন',
      fieldPhone: 'ফোন / হোৱাটছএপ নম্বৰ',
      fieldPhonePlaceholder: '+91 98640 00000',
      fieldEmail: 'ই-মেইল ঠিকনা',
      fieldEmailPlaceholder: 'you@example.com',
      fieldNotes: 'চুলিৰ তথ্য বা বিশেষ অনুৰোধ (ঐচ্ছিক)',
      fieldNotesPlaceholder: 'ৰঙৰ পছন্দ, চুলিৰ দৈৰ্ঘ্য বা ব্ৰাইডেল ট্ৰায়েল সম্পৰ্কে লিখক...',
      submitCta: 'এপইণ্টমেণ্ট নিশ্চিত কৰক',
      submittingCta: 'বুকিং সম্পন্ন হৈ আছে...',
      summaryTitle: 'বুকিং সাৰাংশ',
      summaryService: 'সেৱা',
      summaryStylist: 'বিশেষজ্ঞ',
      summaryDate: 'তাৰিখ',
      summaryTime: 'সময়',
      summaryEstimate: 'আনুমানিক মূল্য',
      selectSlotHint: 'আগবাঢ়িবলৈ ওপৰত থকা এটা খালী সময় বাছনি কৰক।',
      confirmedTitle: 'আপোনাৰ এপইণ্টমেণ্ট নিশ্চিত হ’ল।',
      confirmedSubtitle:
        'আপোনাৰ বাবে নিৰ্দিষ্ট সময় সংৰক্ষিত কৰা হৈছে। চাপাগুৰি ৰোডত আপোনাক আদৰণি জনাবলৈ আমি অপেক্ষা কৰিছোঁ।',
      referenceLabel: 'বুকিং নম্বৰ',
      bookAnother: 'নতুন বুকিং কৰক',
      confirmOnWhatsApp: 'হোৱাটছএপত বুকিং পঠিয়াওক',
      slotTakenError:
        'এই সময়খিনি অলপ আগতে অন্য অতিথিয়ে বুক কৰিছে। অনুগ্ৰহ কৰি অন্য এটা খালী সময় বাছনি কৰক।',
      genericError: 'বুকিং সম্পন্ন কৰিব পৰা নগ’ল। অনুগ্ৰহ কৰি তথ্য পৰীক্ষা কৰি পুনৰ চেষ্টা কৰক।',
      accountBarSignedOut: 'আপোনাৰ আগন্তুক এপইণ্টমেণ্ট চাবলৈ গুগল একাউণ্টেৰে ছাইন ইন কৰক।',
      signInGoogle: 'গুগলেৰে ছাইন ইন কৰক',
      signOut: 'ছাইন আউট',
      myBookingsTitle: 'আপোনাৰ আগন্তুক আৰু শেহতীয়া এপইণ্টমেণ্ট',
      noPastBookings: 'এই একাউণ্টত এতিয়ালৈকে কোনো বুকিং নাই।',
      cancelBooking: 'বাতিল কৰক',
      statusConfirmed: 'নিশ্চিত',
      statusCancelled: 'বাতিল',
      statusCompleted: 'সম্পূৰ্ণ',
      validation: {
        required_service: 'অনুগ্ৰহ কৰি এটা সেৱা বাছনি কৰক।',
        required_stylist: 'অনুগ্ৰহ কৰি এজন বিশেষজ্ঞ বাছনি কৰক।',
        required_date: 'অনুগ্ৰহ কৰি এটা বৈধ তাৰিখ বাছনি কৰক।',
        required_slot: 'অনুগ্ৰহ কৰি এটা খালী সময় বাছনি কৰক।',
        invalid_name: 'অনুগ্ৰহ কৰি আপোনাৰ সম্পূৰ্ণ নাম লিখক।',
        invalid_phone: 'অনুগ্ৰহ কৰি ১০ অংকৰ বৈধ ফোন বা হোৱাটছএপ নম্বৰ দিয়ক।',
        invalid_email: 'অনুগ্ৰহ কৰি এটা বৈধ ই-মেইল ঠিকনা দিয়ক।',
        notes_too_long: 'টোকা ৪০০ আখৰৰ ভিতৰত হ’ব লাগিব।',
      },
    },
    testimonials: {
      kicker: 'অতিথিৰ মতামত',
      heading: 'বঙাইগাঁও আৰু অসমৰ সচেতন অতিথিৰ বিশ্বাস।',
      subtitle:
        'যিসকলে নিখুঁত শিল্প, সময়ানুৱৰ্তিতা আৰু চুলিৰ দীৰ্ঘস্থায়ী স্বাস্থ্যক গুৰুত্ব দিয়ে—তেওঁলোকৰ অভিজ্ঞতা।',
    },
    faq: {
      kicker: 'জৰুৰী তথ্য',
      heading: 'সঘনাই সোধা প্ৰশ্নসমূহ।',
      subtitle:
        'আমাৰ চেলুনলৈ অহাৰ আগতে জানিবলগীয়া সকলো তথ্য—ল’ৰিয়েল সামগ্ৰীৰ পৰা ব্ৰাইডেল বুকিঙলৈ।',
      stillHaveQuestions: 'বুকিং কৰাৰ আগতে ব্যক্তিগতভাৱে কথা পাতিব বিচাৰেনে?',
      conciergeCta: 'হোৱাটছএপ ডেস্কত মেছেজ কৰক',
    },
    footer: {
      tagline:
        'বঙাইগাঁও, অসমত আধুনিক হেয়াৰ আৰ্কিটেকচাৰ, ল’ৰিয়েল প্ৰফেশ্যনেল কালাৰ আৰু বিলাসী স্পা সেৱা।',
      visitHeading: 'আমাৰ ঠিকনা',
      addressLine1: 'প্ৰথম মহলা, শ্ৰী শ্যাম মাৰ্কেট, চাপাগুৰি ৰোড',
      addressLine2: 'বাজাজ ফিনচাৰ্ভৰ কাষত, বঙাইগাঁও, অসম ৭৮৩৩৮০',
      hoursHeading: 'খোলাৰ সময়',
      hoursDetail: 'সোমবাৰ – দেওবাৰ · পুৱা ৯:৩০ – নিশা ৮:০০',
      connectHeading: 'সংযোগ কৰক',
      instagramLabel: 'ইনষ্টাগ্ৰাম @dcolornation',
      whatsappLabel: 'হোৱাটছএপ কনচিয়েৰ্জ',
      copyright: "ডি' কালাৰ নেশ্যন চেলুন। সৰ্বস্বত্ব সংৰক্ষিত।",
    },
    whatsapp: {
      floatingLabel: 'হোৱাটছএপ',
      ariaLabel: "ডি' কালাৰ নেশ্যনৰ সৈতে হোৱাটছএপত কথা পাতক",
      defaultMessage:
        "নমস্কাৰ ডি' কালাৰ নেশ্যন! মই চাপাগুৰি ৰোড চেলুনত এটা এপইণ্টমেণ্টৰ বিষয়ে জানিব বিচাৰিছোঁ।",
    },
  },

  hi: {
    brandName: "डी' कलर नेशन",
    loaderTagline: 'हेयर आर्किटेक्चर · कलर एटेलियर · बोंगाईगांव',
    nav: {
      story: 'परिचय',
      services: 'सेवाएं',
      gallery: 'लुकबुक',
      testimonials: 'समीक्षाएं',
      faq: 'सवाल-जवाब',
      bookCta: 'अपॉइंटमेंट बुक करें',
      menuLabel: 'नेविगेशन मेनू खोलें',
      closeMenuLabel: 'नेविगेशन मेनू बंद करें',
      languageLabel: 'भाषा चुनें',
    },
    hero: {
      eyebrow: 'लोरियल प्रोफेशनल पार्टनर सैलून · चापागुड़ी रोड, बोंगाईगांव',
      headline: 'चमकदार बालों और सधी हुई कला के लिए शांत लक्ज़री।',
      subheadline:
        'एक शांत, आधुनिक हेयर, कलर और ब्यूटी सैंक्चुअरी जहाँ लोरियल प्रोफेशनल विशेषज्ञता और व्यक्तिगत देखभाल का सहज संगम होता है।',
      primaryCta: 'अपॉइंटमेंट बुक करें',
      secondaryCta: 'सेवाएं देखें',
      hoursLabel: 'स्टूडियो समय',
      hoursValue: 'प्रतिदिन · सुबह 9:30 – रात 8:00',
      locationLabel: 'पता',
      locationValue: 'श्री श्याम मार्केट, चापागुड़ी रोड',
      partnerLabel: 'उत्पाद',
      partnerValue: 'लोरियल प्रोफेशनल पेरिस',
      videoPause: 'वीडियो रोकें',
      videoPlay: 'वीडियो चलाएं',
    },
    story: {
      kicker: 'हमारा दर्शन',
      heading: 'शांत अनुभव, सटीक कारीगरी और हर दिन सहज दिखने वाले सुंदर बाल।',
      paragraphOne:
        'डी’ कलर नेशन में हर विजिट एक इत्मीनान भरी बातचीत से शुरू होती है—कैंची या ब्रश उठाने से पहले हम आपके बालों की बनावट, स्किन अंडरटोन और असम के मौसम को ध्यान से समझते हैं।',
      paragraphTwo:
        'चापागुड़ी रोड पर स्थित हमारा रोशन स्टूडियो अंतरराष्ट्रीय लोरियल प्रोफेशनल तकनीकों को बॉटनिकल स्कैल्प थेरेपी के साथ जोड़ता है, ताकि आपके बालों को मिले हल्कापन और टिकाऊ चमक।',
      metrics: [
        { value: '100%', label: 'प्रामाणिक लोरियल प्रोफेशनल उत्पाद' },
        { value: '4', label: 'अनुभवी सीनियर स्टाइलिस्ट एवं ब्राइडल विशेषज्ञ' },
        { value: '0 मिनट', label: 'रियल-टाइम स्लॉट बुकिंग के साथ बिना प्रतीक्षा सेवा' },
      ],
      quote:
        'बेहतरीन बाल कभी बनावटी नहीं लगते—वे प्राकृतिक रोशनी में खिलते हैं और आपकी सहज पहचान बन जाते हैं।',
      quoteCaption: "डी' कलर नेशन स्टूडियो दर्शन",
    },
    services: {
      kicker: 'सेवा सूची',
      heading: 'सधी हुई सटीकता के साथ तैयार सेवाएं।',
      subtitle:
        'पारदर्शी शुरुआती मूल्य और पर्याप्त सेशन समय। किसी भी सेवा को चुनकर सीधे अपनी लाइव बुकिंग शुरू करें।',
      categories: {
        all: 'सभी सेवाएं',
        hair: 'हेयर आर्किटेक्चर',
        color: 'कलर एटेलियर',
        rituals: 'स्पा एवं स्किन केयर',
        bridal: 'ब्राइडल कॉउचर',
      },
      signatureLabel: 'सिग्नेचर',
      minutesSuffix: 'मिनट',
      startingFrom: 'शुरुआत',
      reserveAction: 'बुक करें',
      selectedAction: 'चयनित',
    },
    brands: {
      label: 'हमारे विश्वसनीय शैंपू, क्रीम्स और प्रोफेशनल ब्रांड्स',
    },
    gallery: {
      kicker: 'लुकबुक',
      heading: 'स्टूडियो से हमारी चुनिंदा कला।',
      subtitle:
        'प्राकृतिक रोशनी में चमकता डाइमेंशनल कलर और सौम्य ब्राइडल स्टाइलिंग—हमारे @dcolornation इंस्टाग्राम से चुनी हुई झलकियाँ।',
      instagramCta: 'इंस्टाग्राम पर @dcolornation फ़ॉलो करें',
    },
    booking: {
      kicker: 'लाइव बुकिंग',
      heading: 'रियल-टाइम में अपना अपॉइंटमेंट बुक करें।',
      subtitle:
        'स्टाइलिस्ट और तारीख के अनुसार लाइव स्लॉट उपलब्धता देखें। पुष्टि होते ही आपका समय विशेष रूप से आपके लिए लॉक हो जाता है।',
      stepService: '01. सेवाएं चुनें (एक से अधिक चुन सकते हैं)',
      selectServicesPlaceholder: 'एक या अधिक सेवाएं चुनें...',
      servicesSelectedSuffix: 'चयनित',
      doneSelecting: 'पूर्ण',
      removeServiceLabel: 'हटाएं',
      totalDurationLabel: 'अनुमानित कुल समय',
      stepStylist: '02. विशेषज्ञ चुनें',
      stepDate: '03. तारीख चुनें',
      stepTime: '04. रियल-टाइम स्लॉट उपलब्धता',
      stepDetails: '05. अतिथि विवरण',
      liveStatusLabel: 'लाइव स्टूडियो कैलेंडर',
      liveSlotsOpen: 'स्लॉट उपलब्ध हैं',
      slotAvailable: 'उपलब्ध',
      slotBooked: 'बुक है',
      slotPast: 'समाप्त',
      noSlotsLeft: 'इस तारीख के लिए इस विशेषज्ञ के सभी स्लॉट बुक हो चुके हैं। कृपया दूसरी तारीख या स्टाइलिस्ट चुनें।',
      fieldName: 'पूरा नाम',
      fieldNamePlaceholder: 'उदा. प्रियंका बर्मन',
      fieldPhone: 'फ़ोन / व्हाट्सएप नंबर',
      fieldPhonePlaceholder: '+91 98640 00000',
      fieldEmail: 'ईमेल पता',
      fieldEmailPlaceholder: 'you@example.com',
      fieldNotes: 'बालों का इतिहास या विशेष अनुरोध (वैकल्पिक)',
      fieldNotesPlaceholder: 'कलर की पसंद, बालों की लंबाई या ब्राइडल ट्रायल के बारे में लिखें...',
      submitCta: 'अपॉइंटमेंट पक्का करें',
      submittingCta: 'स्लॉट लॉक हो रहा है...',
      summaryTitle: 'बुकिंग सारांश',
      summaryService: 'सेवा',
      summaryStylist: 'विशेषज्ञ',
      summaryDate: 'तारीख',
      summaryTime: 'समय',
      summaryEstimate: 'अनुमानित मूल्य',
      selectSlotHint: 'आगे बढ़ने के लिए ऊपर से एक उपलब्ध समय स्लॉट चुनें।',
      confirmedTitle: 'आपका अपॉइंटमेंट पक्का हो गया है।',
      confirmedSubtitle:
        'आपका समय रियल-टाइम में आरक्षित कर लिया गया है। चापागुड़ी रोड स्टूडियो में आपका स्वागत करने के लिए हम तत्पर हैं।',
      referenceLabel: 'बुकिंग रेफरेंस',
      bookAnother: 'नई बुकिंग करें',
      confirmOnWhatsApp: 'व्हाट्सएप पर पुष्टि भेजें',
      slotTakenError:
        'यह समय स्लॉट अभी किसी अन्य अतिथि द्वारा बुक कर लिया गया है। कृपया कोई अन्य उपलब्ध स्लॉट चुनें।',
      genericError: 'आपकी बुकिंग पूरी नहीं हो सकी। कृपया विवरण जांचें और पुनः प्रयास करें।',
      accountBarSignedOut: 'अपनी आने वाली बुकिंग देखने या रद्द करने के लिए Google से साइन इन करें।',
      signInGoogle: 'Google से साइन इन करें',
      signOut: 'साइन आउट',
      myBookingsTitle: 'आपके आगामी और हाल के अपॉइंटमेंट',
      noPastBookings: 'इस खाते से अभी तक कोई अपॉइंटमेंट बुक नहीं किया गया है।',
      cancelBooking: 'रद्द करें',
      statusConfirmed: 'पुष्ट',
      statusCancelled: 'रद्द',
      statusCompleted: 'पूर्ण',
      validation: {
        required_service: 'कृपया एक सेवा चुनें।',
        required_stylist: 'कृपया एक विशेषज्ञ चुनें।',
        required_date: 'कृपया एक मान्य तारीख चुनें।',
        required_slot: 'कृपया एक उपलब्ध समय स्लॉट चुनें।',
        invalid_name: 'कृपया अपना पूरा नाम दर्ज करें।',
        invalid_phone: 'कृपया 10 अंकों का मान्य फ़ोन या व्हाट्सएप नंबर दर्ज करें।',
        invalid_email: 'कृपया एक मान्य ईमेल पता दर्ज करें।',
        notes_too_long: 'नोट्स 400 अक्षरों से कम होने चाहिए।',
      },
    },
    testimonials: {
      kicker: 'अतिथि अनुभव',
      heading: 'बोंगाईगांव और असम के ग्राहकों का भरोसा।',
      subtitle:
        'उन अतिथियों की वास्तविक समीक्षाएं जो शांत कारीगरी, समय की पाबंदी और बालों की सेहत को महत्व देते हैं।',
    },
    faq: {
      kicker: 'आवश्यक जानकारी',
      heading: 'अक्सर पूछे जाने वाले सवाल।',
      subtitle:
        'स्टूडियो आने से पहले हर जरूरी जानकारी—लोरियल प्रोफेशनल उत्पादों से लेकर ब्राइडल बुकिंग तक।',
      stillHaveQuestions: 'बुकिंग से पहले व्यक्तिगत परामर्श लेना चाहते हैं?',
      conciergeCta: 'हमारे व्हाट्सएप डेस्क पर संदेश भेजें',
    },
    footer: {
      tagline:
        'बोंगाईगांव, असम में आधुनिक हेयर आर्किटेक्चर, लोरियल प्रोफेशनल कलर आर्टिस्ट्री और स्पा सेवाएं।',
      visitHeading: 'स्टूडियो का पता',
      addressLine1: 'प्रथम तल, श्री श्याम मार्केट, चापागुड़ी रोड',
      addressLine2: 'बजाज फिनसर्व के पास, बोंगाईगांव, असम 783380',
      hoursHeading: 'खुलने का समय',
      hoursDetail: 'सोमवार – रविवार · सुबह 9:30 – रात 8:00',
      connectHeading: 'संपर्क करें',
      instagramLabel: 'इंस्टाग्राम @dcolornation',
      whatsappLabel: 'व्हाट्सएप सहायता',
      copyright: "डी' कलर नेशन सैलून। सर्वाधिकार सुरक्षित।",
    },
    whatsapp: {
      floatingLabel: 'व्हाट्सएप',
      ariaLabel: "व्हाट्सएप पर डी' कलर नेशन से चैट करें",
      defaultMessage:
        "नमस्ते डी' कलर नेशन! मैं चापागुड़ी रोड सैलून में अपॉइंटमेंट के बारे में जानकारी लेना चाहता/चाहती हूँ।",
    },
  },
};
