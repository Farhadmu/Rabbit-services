import type { LocalizedText } from "@/types/booking";

export const SITE_CONFIG = {
  isDemo: false,
  brandName: "Rabbit Service",
  category: {
    en: "Home Maintenance & Property Solutions",
    bn: "মেরামত • রক্ষণাবেক্ষণ • নির্মাণ কারিগরি সেবা",
  } satisfies LocalizedText,
  heading: {
    en: "Complete Home & Property Solutions",
    bn: "আপনার প্রপার্টি, আমাদের সম্পূর্ণ দায়িত্ব",
  } satisfies LocalizedText,
  taglines: [
    "আপনার প্রয়োজনে, আমরা হাজির",
    "Your Home, Our Responsibility",
    "একটি কলেই, সম্পত্তির সকল সমাধান।",
    "One Call. Complete Property Solutions.",
    "Everything Your Home Needs.",
  ],
  demoNotice: {
    bn: "মূল্য আলোচনা সাপেক্ষে | মেরামত • রক্ষণাবেক্ষণ • নির্মাণ কারিগরি সেবা | ৫ দিনের ফ্রি সার্ভিস গ্যারান্টি",
    en: "Price on discussion | Repair • Maintenance • Technical Construction | 5-Day Free Service Guarantee",
  } satisfies LocalizedText,
  // আসল contact details (owner-confirmed)
  contact: {
    isDemo: false,
    phoneDisplay: "+880 18 0585 0980",
    phoneHref: "tel:+8801805850980",
    whatsappDisplay: "+880 18 0585 0981",
    whatsappHref: "https://wa.me/8801805850981",
    facebookHref: "https://facebook.com/rabbitservice.bd",
    instagramHref: "https://www.instagram.com/rabbitservice.bd",
    email: "info@rabbitservice.bd",
    address: {
      bn: "House-11, Road-16, Block-C, Mirpur, Dhaka-1216",
      en: "House-11, Road-16, Block-C, Mirpur, Dhaka-1216",
    } satisfies LocalizedText,
    hours: {
      bn: "প্রতিদিন সকাল ৮টা – রাত ১০টা",
      en: "Daily 8:00 AM – 10:00 PM",
    } satisfies LocalizedText,
    coverageAreas: [
      { bn: "মানিকগঞ্জ", en: "Manikganj" },
      { bn: "রামপুরা", en: "Rampura" },
      { bn: "বাড্ডা", en: "Badda" },
      { bn: "বনশ্রী", en: "Banasree" },
      { bn: "মিরপুর", en: "Mirpur" },
      { bn: "উত্তরা", en: "Uttara" },
      { bn: "ধানমন্ডি", en: "Dhanmondi" },
      { bn: "গুলশান", en: "Gulshan" },
      { bn: "মোহাম্মদপুর", en: "Mohammadpur" },
      { bn: "হাজী", en: "Hazi" },
      { bn: "খিলগাঁও", en: "Khilgaon" },
    ],
  },
  guarantee: {
    title: {
      bn: "৫ দিনের ফ্রি সার্ভিস গ্যারান্টি",
      en: "5-Day Free Service Guarantee",
    } satisfies LocalizedText,
    summary: {
      bn: "Rabbit Service প্রতিটি কাজের মান নিশ্চিত করতে প্রতিশ্রুতিবদ্ধ। সার্ভিস সম্পন্ন হওয়ার পর ৫ দিনের মধ্যে একই সমস্যা পুনরায় দেখা দিলে এবং তা দুর্ঘটনাজনিত না হলে, Rabbit Service কোনো অতিরিক্ত লেবার চার্জ ছাড়াই ফলো-আপ টেকনিশিয়ান সার্ভিস প্রদান করবে।",
      en: "If the same issue recurs within five days of service completion, provided it is not caused by an accident, misuse or external damage, Rabbit Service will provide a follow-up service free of labour charges.",
    } satisfies LocalizedText,
    terms: [
      {
        bn: "টেকনিশিয়ানের কাজের খরচ সম্পূর্ণ ফ্রি।",
        en: "The guarantee covers technician labour charges only.",
      },
      {
        bn: "নতুন পার্টস বা মালামাল লাগলে তার দাম গ্রাহককে দিতে হবে।",
        en: "Any replacement parts or materials required will be charged separately.",
      },
      {
        bn: "টেকনিশিয়ানের যাতায়াত খরচ গ্রাহককে বহন করতে হবে।",
        en: "Technician transportation costs will be the customer's responsibility.",
      },
      {
        bn: "শুধু আগের সার্ভিসে ঠিক করা একই সমস্যার জন্য প্রযোজ্য।",
        en: "This guarantee applies only to the same issue reported during the original service.",
      },
      {
        bn: "দুর্ঘটনা, ভুল ব্যবহার বা বাইরের কোনো ক্ষতির কারণে সমস্যা হলে এই সুবিধা পাওয়া যাবে না।",
        en: "Not applicable to accidents, misuse, or external damage.",
      },
    ],
  },
} as const;
