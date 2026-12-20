import type { BookingStatus, Locale, PropertyType } from "@/types/booking";

export interface Dictionary {
  nav: {
    home: string;
    services: string;
    solutions: string;
    team: string;
    about: string;
    trackBooking: string;
    contact: string;
    bookNow: string;
    callForService: string;
    adminPanel: string;
    openMenu: string;
    closeMenu: string;
  };
  common: {
    demoBadge: string;
    learnMore: string;
    viewDetails: string;
    bookThisService: string;
    callNow: string;
    allCategories: string;
    searchPlaceholder: string;
    noResults: string;
    resetFilters: string;
    loading: string;
    startingFrom: string;
    priceOnRequest: string;
    priceDiscussion: string;
    demoLabel: string;
    estimatedTime: string;
    backToServices: string;
    back: string;
    nextStep: string;
    submitBooking: string;
    submitting: string;
  };
  propertyTypes: Record<PropertyType, string>;
  statuses: Record<BookingStatus, string>;
  home: {
    eyebrow: string;
    heroTitle: string;
    heroSubtitle: string;
    heroCtaPrimary: string;
    heroCtaSecondary: string;
    trust1Title: string;
    trust1Desc: string;
    trust2Title: string;
    trust2Desc: string;
    trust3Title: string;
    trust3Desc: string;
    guaranteeHeading: string;
    propertySectionEyebrow: string;
    propertySectionTitle: string;
    categoriesEyebrow: string;
    categoriesTitle: string;
    popularEyebrow: string;
    popularTitle: string;
    viewAllServices: string;
    whyChooseTitle: string;
    whyChooseSubtitle: string;
    coverageEyebrow: string;
    coverageTitle: string;
    faqEyebrow: string;
    faqTitle: string;
    bottomCtaTitle: string;
    bottomCtaSubtitle: string;
  };
  servicesPage: {
    eyebrow: string;
    title: string;
    subtitle: string;
    allTab: string;
    tasksIncluded: string;
    relatedServices: string;
    workProcessTitle: string;
  };
  booking: {
    eyebrow: string;
    title: string;
    subtitle: string;
    step1: string;
    step2: string;
    step3: string;
    selectPropertyType: string;
    selectCategory: string;
    selectService: string;
    propertyAddressLabel: string;
    propertyAddressPlaceholder: string;
    preferredScheduleLabel: string;
    preferredSchedulePlaceholder: string;
    issueDescriptionLabel: string;
    issueDescriptionPlaceholder: string;
    customerNameLabel: string;
    customerNamePlaceholder: string;
    phoneLabel: string;
    phonePlaceholder: string;
    emailLabel: string;
    emailPlaceholder: string;
    optional: string;
    reviewTitle: string;
    successTitle: string;
    successMessage: string;
    bookingIdLabel: string;
    trackYourBooking: string;
    bookAnother: string;
    directContactTitle: string;
  };
  tracking: {
    eyebrow: string;
    title: string;
    subtitle: string;
    bookingIdLabel: string;
    bookingIdPlaceholder: string;
    phoneLabel: string;
    phonePlaceholder: string;
    searchButton: string;
    searching: string;
    notFoundError: string;
    timelineTitle: string;
    currentStatus: string;
    serviceLabel: string;
    createdAtLabel: string;
    privacyNote: string;
  };
  admin: {
    loginTitle: string;
    loginSubtitle: string;
    emailLabel: string;
    passwordLabel: string;
    loginButton: string;
    loggingIn: string;
    dashboardTitle: string;
    bookingsTitle: string;
    signOut: string;
    totalBookings: string;
    pendingCount: string;
    activeCount: string;
    completedCount: string;
    cancelledCount: string;
    searchPlaceholder: string;
    filterByStatus: string;
    allStatuses: string;
    updateStatus: string;
    statusNotePlaceholder: string;
    saveStatus: string;
    backToList: string;
    customerInfo: string;
    bookingDetails: string;
    timelineHistory: string;
    fieldName: string;
    fieldPhone: string;
    fieldEmail: string;
    fieldPropertyType: string;
    fieldAddress: string;
    fieldSchedule: string;
    fieldIssue: string;
    fieldStatus: string;
    fieldCustomerNote: string;
    statusUpdatedOk: string;
    statusUpdateFailed: string;
    networkError: string;
  };
  footer: {
    servicesHeading: string;
    quickLinksHeading: string;
    contactHeading: string;
    guaranteeTermsLink: string;
    copyright: string;
  };
}

export const DICTIONARIES: Record<Locale, Dictionary> = {
  bn: {
    nav: {
      home: "হোম",
      services: "সার্ভিস",
      solutions: "সলিউশন",
      team: "আমাদের টিম",
      about: "আমাদের সম্পর্কে",
      trackBooking: "বুকিং ট্র্যাক",
      contact: "যোগাযোগ",
      bookNow: "বুক করুন",
      callForService: "সার্ভিসের জন্য কল করুন",
      adminPanel: "অ্যাডমিন প্যানেল",
      openMenu: "মেনু খুলুন",
      closeMenu: "মেনু বন্ধ করুন",
    },
    common: {
      demoBadge: "ডেমো তথ্য",
      learnMore: "আরও জানুন",
      viewDetails: "বিস্তারিত দেখুন",
      bookThisService: "এই সার্ভিস বুক করুন",
      callNow: "এখনই কল করুন",
      allCategories: "সব ক্যাটাগরি",
      searchPlaceholder: "সার্ভিস খুঁজুন (যেমন: AC, Plumbing, Painting...)",
      noResults: "কোনো ফলাফল পাওয়া যায়নি।",
      resetFilters: "ফিল্টার রিসেট করুন",
      loading: "লোড হচ্ছে...",
      startingFrom: "শুরু",
      priceOnRequest: "মূল্য জানতে কল করুন",
      priceDiscussion: "মূল্য আলোচনা সাপেক্ষে",
      demoLabel: "(ডেমো)",
      estimatedTime: "সম্ভাব্য সময়",
      backToServices: "সব সার্ভিসে ফিরে যান",
      back: "পূর্ববর্তী ধাপ",
      nextStep: "পরবর্তী ধাপ",
      submitBooking: "বুকিং জমা দিন",
      submitting: "জমা হচ্ছে...",
    },
    propertyTypes: {
      residential: "আবাসিক (Residential)",
      commercial: "কমার্শিয়াল (Commercial)",
      "new-construction": "নতুন নির্মাণ (New Construction)",
    },
    statuses: {
      Pending: "অপেক্ষমান (Pending)",
      Reviewed: "পর্যালোচিত (Reviewed)",
      Approved: "অনুমোদিত (Approved)",
      "In Progress": "কাজ চলছে (In Progress)",
      Completed: "সম্পন্ন (Completed)",
      Cancelled: "বাতিল (Cancelled)",
    },
    home: {
      eyebrow: "আপনার প্রয়োজনে, আমরা হাজির",
      heroTitle: "আপনার প্রপার্টি, আমাদের সম্পূর্ণ দায়িত্ব",
      heroSubtitle:
        "বাসা, অফিস ও নতুন নির্মিত ভবনের রক্ষণাবেক্ষণ, মেরামত, ইনস্টলেশন ও সম্পূর্ণ প্রপার্টি সলিউশন—সবকিছু এক ঠিকানায়।",
      heroCtaPrimary: "বুকিং দিন",
      heroCtaSecondary: "এখনই কল করুন",
      trust1Title: "৫ দিনের সার্ভিস গ্যারান্টি",
      trust1Desc: "একই সমস্যা পুনরায় দেখা দিলে শর্তসাপেক্ষে ফ্রি লেবার ফলো-আপ",
      trust2Title: "দ্রুত সাড়া ও স্পষ্ট যোগাযোগ",
      trust2Desc: "বুকিং থেকে কাজ সম্পন্ন পর্যন্ত স্বচ্ছ আপডেট",
      trust3Title: "দক্ষ ও অভিজ্ঞ টেকনিশিয়ান",
      trust3Desc: "বাসা, অফিস ও কনস্ট্রাকশন টেকনিক্যাল কাজে অভিজ্ঞ টিম",
      guaranteeHeading: "আপনার বাড়ি ও প্রতিষ্ঠানের নির্ভরযোগ্য সার্ভিস পার্টনার",
      propertySectionEyebrow: "প্রপার্টি অনুযায়ী সার্ভিস",
      propertySectionTitle: "আপনার প্রপার্টির ধরন নির্বাচন করুন",
      categoriesEyebrow: "আমাদের সেবাসমূহ (Our Services)",
      categoriesTitle: "আমাদের সেবাসমূহ",
      popularEyebrow: "জনপ্রিয় সার্ভিস",
      popularTitle: "ঘর ও প্রপার্টির সকল সমাধান, এক ঠিকানায়",
      viewAllServices: "সকল সার্ভিস দেখুন",
      whyChooseTitle: "কেন Rabbit Service বেছে নেবেন?",
      whyChooseSubtitle: "একটি কলেই, সম্পত্তির সকল সমাধান।",
      coverageEyebrow: "সেবা এলাকা",
      coverageTitle: "আপনার এলাকায়, আমাদের সেবা",
      faqEyebrow: "সাধারণ জিজ্ঞাসা",
      faqTitle: "আপনার প্রশ্নের উত্তর",
      bottomCtaTitle: "আপনার প্রপার্টির সকল সমস্যায়, সমাধান এখন এক ঠিকানায়।",
      bottomCtaSubtitle: "আপনার প্রয়োজন জানান, দ্রুত সেবা পৌঁছে দিতে আমরা প্রস্তুত।",
    },
    servicesPage: {
      eyebrow: "সম্পূর্ণ সার্ভিস ক্যাটালগ",
      title: "আপনার প্রপার্টির জন্য প্রয়োজনীয় সকল সার্ভিস",
      subtitle:
        "আমাদের সেবাসমূহ (Our Services) — তিনটি ক্যাটাগরিতে ২১টি সেবার বিস্তারিত তালিকা। একটি কলেই, সম্পত্তির সকল সমাধান।",
      allTab: "সব ক্যাটাগরি",
      tasksIncluded: "এই সার্ভিসে যা যা করা হয়",
      relatedServices: "সম্পর্কিত অন্যান্য সার্ভিস",
      workProcessTitle: "কাজের ধাপসমূহ",
    },
    booking: {
      eyebrow: "যোগাযোগ ও অনলাইন বুকিং",
      title: "তিন ধাপে আপনার সার্ভিস বুক করুন",
      subtitle: "প্রয়োজনীয় তথ্য দিন—সফলভাবে জমা হলে আপনি একটি ইউনিক বুকিং আইডি পাবেন।",
      step1: "সার্ভিস নির্বাচন",
      step2: "প্রপার্টি তথ্য",
      step3: "গ্রাহকের তথ্য",
      selectPropertyType: "১. প্রপার্টির ধরন নির্বাচন করুন",
      selectCategory: "২. সার্ভিস ক্যাটাগরি",
      selectService: "৩. নির্দিষ্ট সার্ভিস নির্বাচন করুন",
      propertyAddressLabel: "প্রপার্টির পূর্ণ ঠিকানা",
      propertyAddressPlaceholder: "বাড়ি নং, রোড, এলাকা ও ফ্লোর/ফ্ল্যাট নং লিখুন",
      preferredScheduleLabel: "পছন্দের তারিখ ও সময়",
      preferredSchedulePlaceholder: "যেমন: আগামীকাল সকাল ১১টা – দুপুর ১টা",
      issueDescriptionLabel: "সমস্যার বিবরণ / কাজের চাহিদা",
      issueDescriptionPlaceholder: "সমস্যা বা কাজের বিস্তারিত সংক্ষেপে লিখুন",
      customerNameLabel: "আপনার পূর্ণ নাম",
      customerNamePlaceholder: "আপনার নাম লিখুন",
      phoneLabel: "মোবাইল নম্বর",
      phonePlaceholder: "01XXXXXXXXX",
      emailLabel: "ইমেইল",
      emailPlaceholder: "name@example.com",
      optional: "(ঐচ্ছিক)",
      reviewTitle: "তথ্য যাচাই করুন",
      successTitle: "আপনার বুকিং রিকোয়েস্ট জমা হয়েছে!",
      successMessage:
        "আপনার বুকিংটি বর্তমানে পর্যালোচনার জন্য অপেক্ষমান (Pending) রয়েছে। নিচের বুকিং আইডি ও আপনার মোবাইল নম্বর সংরক্ষণ করুন।",
      bookingIdLabel: "আপনার বুকিং আইডি",
      trackYourBooking: "বুকিং স্ট্যাটাস ট্র্যাক করুন",
      bookAnother: "আরেকটি সার্ভিস বুক করুন",
      directContactTitle: "সরাসরি যোগাযোগ করুন",
    },
    tracking: {
      eyebrow: "সুরক্ষিত বুকিং ট্র্যাকিং",
      title: "আপনার সার্ভিসের সর্বশেষ অবস্থা জানুন",
      subtitle:
        "গোপনীয়তা রক্ষার স্বার্থে বুকিং দেখতে বুকিং আইডি এবং বুকিংয়ে ব্যবহৃত মোবাইল নম্বর উভয়ই আবশ্যক।",
      bookingIdLabel: "বুকিং আইডি",
      bookingIdPlaceholder: "যেমন: RS-8F3K2A",
      phoneLabel: "মোবাইল নম্বর",
      phonePlaceholder: "01XXXXXXXXX",
      searchButton: "খুঁজুন",
      searching: "খোঁজা হচ্ছে...",
      notFoundError: "প্রদত্ত বুকিং আইডি ও মোবাইল নম্বরের সাথে মিল পাওয়া যায়নি। অনুগ্রহ করে তথ্য যাচাই করুন।",
      timelineTitle: "সার্ভিস স্ট্যাটাস টাইমলাইন",
      currentStatus: "বর্তমান অবস্থা",
      serviceLabel: "সার্ভিস",
      createdAtLabel: "বুকিংয়ের সময়",
      privacyNote: "আপনার ব্যক্তিগত ঠিকানা ও বিস্তারিত তথ্য নিরাপত্তার স্বার্থে এখানে প্রদর্শন করা হয় না।",
    },
    admin: {
      loginTitle: "অ্যাডমিন প্যানেল লগইন",
      loginSubtitle: "অনুমোদিত অ্যাডমিন অ্যাকাউন্ট দিয়ে লগইন করুন। পাবলিক রেজিস্ট্রেশন নিষ্ক্রিয়।",
      emailLabel: "অ্যাডমিন ইমেইল",
      passwordLabel: "পাসওয়ার্ড",
      loginButton: "লগইন করুন",
      loggingIn: "যাচাই হচ্ছে...",
      dashboardTitle: "অ্যাডমিন ড্যাশবোর্ড",
      bookingsTitle: "সকল বুকিং তালিকা",
      signOut: "লগআউট",
      totalBookings: "মোট বুকিং",
      pendingCount: "অপেক্ষমান",
      activeCount: "অনুমোদিত / চলমান",
      completedCount: "সম্পন্ন",
      cancelledCount: "বাতিল",
      searchPlaceholder: "বুকিং আইডি, নাম বা মোবাইল দিয়ে খুঁজুন...",
      filterByStatus: "স্ট্যাটাস ফিল্টার",
      allStatuses: "সকল স্ট্যাটাস",
      updateStatus: "স্ট্যাটাস আপডেট করুন",
      statusNotePlaceholder: "গ্রাহকের জন্য সংক্ষিপ্ত নোট (ঐচ্ছিক)",
      saveStatus: "স্ট্যাটাস সংরক্ষণ করুন",
      backToList: "তালিকায় ফিরে যান",
      customerInfo: "গ্রাহকের তথ্য",
      bookingDetails: "বুকিংয়ের বিবরণ",
      timelineHistory: "স্ট্যাটাস টাইমলাইন ইতিহাস",
      fieldName: "গ্রাহকের নাম",
      fieldPhone: "মোবাইল নম্বর",
      fieldEmail: "ইমেইল",
      fieldPropertyType: "প্রপার্টির ধরন",
      fieldAddress: "ঠিকানা",
      fieldSchedule: "পছন্দের সময়",
      fieldIssue: "সমস্যার বিবরণ",
      fieldStatus: "স্ট্যাটাস",
      fieldCustomerNote: "গ্রাহকের জন্য নোট",
      statusUpdatedOk: "স্ট্যাটাস সফলভাবে আপডেট হয়েছে।",
      statusUpdateFailed: "স্ট্যাটাস আপডেট করা যায়নি।",
      networkError: "নেটওয়ার্ক সমস্যার কারণে আপডেট করা যায়নি।",
    },
    footer: {
      servicesHeading: "সার্ভিস সমূহ",
      quickLinksHeading: "দ্রুত লিঙ্ক",
      contactHeading: "যোগাযোগ",
      guaranteeTermsLink: "৫ দিনের গ্যারান্টি শর্ত",
      copyright: "© ২০২৬ Rabbit Service • সর্বস্বত্ব সংরক্ষিত",
    },
  },
  en: {
    nav: {
      home: "Home",
      services: "Services",
      solutions: "Solutions",
      team: "Our Team",
      about: "About Us",
      trackBooking: "Track Booking",
      contact: "Contact",
      bookNow: "Book Now",
      callForService: "Call for Service",
      adminPanel: "Admin Panel",
      openMenu: "Open menu",
      closeMenu: "Close menu",
    },
    common: {
      demoBadge: "Demo Data",
      learnMore: "Learn More",
      viewDetails: "View Details",
      bookThisService: "Book This Service",
      callNow: "Call Now",
      allCategories: "All Categories",
      searchPlaceholder: "Search services (e.g. AC, Plumbing, Painting...)",
      noResults: "No matching results found.",
      resetFilters: "Reset Filters",
      loading: "Loading...",
      startingFrom: "From",
      priceOnRequest: "Call for Price",
      priceDiscussion: "Price on discussion",
      demoLabel: "(Demo)",
      estimatedTime: "Estimated Time",
      backToServices: "Back to All Services",
      back: "Previous Step",
      nextStep: "Next Step",
      submitBooking: "Submit Booking",
      submitting: "Submitting...",
    },
    propertyTypes: {
      residential: "Residential",
      commercial: "Commercial & Office",
      "new-construction": "New Construction",
    },
    statuses: {
      Pending: "Pending",
      Reviewed: "Reviewed",
      Approved: "Approved",
      "In Progress": "In Progress",
      Completed: "Completed",
      Cancelled: "Cancelled",
    },
    home: {
      eyebrow: "Your Home, Our Responsibility",
      heroTitle: "Complete Home & Property Solutions",
      heroSubtitle:
        "From everyday maintenance and repairs to new installations, renovation, and construction-related technical works—all under one roof.",
      heroCtaPrimary: "Book a Service",
      heroCtaSecondary: "Call Now",
      trust1Title: "5-Day Service Guarantee",
      trust1Desc: "Follow-up labour service at no extra charge if the same issue recurs (T&Cs apply)",
      trust2Title: "Prompt Response & Clarity",
      trust2Desc: "Transparent updates from booking submission through completion",
      trust3Title: "Skilled Technical Team",
      trust3Desc: "Dedicated professionals for residential, commercial, and new construction",
      guaranteeHeading: "Your Reliable Service Partner for Home & Business",
      propertySectionEyebrow: "By Property Type",
      propertySectionTitle: "Choose Your Property Category",
      categoriesEyebrow: "Our Services",
      categoriesTitle: "Our Services",
      popularEyebrow: "Popular Services",
      popularTitle: "Everything Your Home Needs",
      viewAllServices: "View All Services",
      whyChooseTitle: "Why Choose Rabbit Service?",
      whyChooseSubtitle: "One Call. Complete Property Solutions.",
      coverageEyebrow: "Service Area",
      coverageTitle: "Our Service, in Your Area",
      faqEyebrow: "FAQ",
      faqTitle: "Frequently Asked Questions",
      bottomCtaTitle: "Every Property Problem, One Address for the Solution.",
      bottomCtaSubtitle: "Tell us what you need — we are ready to deliver fast service.",
    },
    servicesPage: {
      eyebrow: "Complete Service Catalogue",
      title: "All Services for Your Property",
      subtitle:
        "Our Services — explore all 21 services across our three categories. One Call. Complete Property Solutions.",
      allTab: "All Categories",
      tasksIncluded: "Tasks & Scope Included",
      relatedServices: "Related Services",
      workProcessTitle: "How It Works",
    },
    booking: {
      eyebrow: "Contact & Online Booking",
      title: "Book Your Service in 3 Simple Steps",
      subtitle: "Submit your request and receive a unique Booking ID to track progress.",
      step1: "Select Service",
      step2: "Property Details",
      step3: "Customer Info",
      selectPropertyType: "1. Select Property Type",
      selectCategory: "2. Service Category",
      selectService: "3. Select Specific Service",
      propertyAddressLabel: "Full Property Address",
      propertyAddressPlaceholder: "House/Flat no, road, area, and floor",
      preferredScheduleLabel: "Preferred Date & Time",
      preferredSchedulePlaceholder: "e.g., Tomorrow 11:00 AM – 1:00 PM",
      issueDescriptionLabel: "Issue / Work Description",
      issueDescriptionPlaceholder: "Briefly describe the issue or required work",
      customerNameLabel: "Full Name",
      customerNamePlaceholder: "Enter your full name",
      phoneLabel: "Mobile Number",
      phonePlaceholder: "01XXXXXXXXX",
      emailLabel: "Email Address",
      emailPlaceholder: "name@example.com",
      optional: "(Optional)",
      reviewTitle: "Review Your Booking",
      successTitle: "Booking Request Submitted!",
      successMessage:
        "Your booking is currently Pending review. Save your unique Booking ID and phone number to track status updates.",
      bookingIdLabel: "Your Booking ID",
      trackYourBooking: "Track Booking Status",
      bookAnother: "Book Another Service",
      directContactTitle: "Direct Contact",
    },
    tracking: {
      eyebrow: "Protected Booking Tracking",
      title: "Check Your Service Status",
      subtitle:
        "For your privacy, both your Booking ID and the mobile number used during booking are required.",
      bookingIdLabel: "Booking ID",
      bookingIdPlaceholder: "e.g., RS-8F3K2A",
      phoneLabel: "Mobile Number",
      phonePlaceholder: "01XXXXXXXXX",
      searchButton: "Track",
      searching: "Searching...",
      notFoundError: "No matching booking found for that ID and phone number. Please verify your details.",
      timelineTitle: "Service Status Timeline",
      currentStatus: "Current Status",
      serviceLabel: "Service",
      createdAtLabel: "Submitted At",
      privacyNote: "Personal address and contact details are hidden here for customer privacy.",
    },
    admin: {
      loginTitle: "Admin Portal Login",
      loginSubtitle: "Sign in with an authorized admin account. Public registration is disabled.",
      emailLabel: "Admin Email",
      passwordLabel: "Password",
      loginButton: "Sign In",
      loggingIn: "Signing in...",
      dashboardTitle: "Admin Dashboard",
      bookingsTitle: "All Bookings",
      signOut: "Sign Out",
      totalBookings: "Total Bookings",
      pendingCount: "Pending",
      activeCount: "Approved / In Progress",
      completedCount: "Completed",
      cancelledCount: "Cancelled",
      searchPlaceholder: "Search by Booking ID, name, or phone...",
      filterByStatus: "Filter by status",
      allStatuses: "All Statuses",
      updateStatus: "Update Status",
      statusNotePlaceholder: "Optional customer-visible status note",
      saveStatus: "Save Status",
      backToList: "Back to Bookings",
      customerInfo: "Customer Information",
      bookingDetails: "Booking Details",
      timelineHistory: "Status Timeline History",
      fieldName: "Name",
      fieldPhone: "Phone",
      fieldEmail: "Email",
      fieldPropertyType: "Property Type",
      fieldAddress: "Address",
      fieldSchedule: "Preferred Schedule",
      fieldIssue: "Issue Description",
      fieldStatus: "Status",
      fieldCustomerNote: "Customer Note",
      statusUpdatedOk: "Status updated successfully.",
      statusUpdateFailed: "Update failed",
      networkError: "Network error while updating status.",
    },
    footer: {
      servicesHeading: "Services",
      quickLinksHeading: "Quick Links",
      contactHeading: "Contact",
      guaranteeTermsLink: "5-Day Guarantee Terms",
      copyright: "© 2026 Rabbit Service • All rights reserved",
    },
  },
};
