// বাংলাদেশ জাতীয়তাবাদী দল (বিএনপি) ও অঙ্গ-সহযোগী সংগঠনের তথ্য।
// বিঃদ্রঃ কোনো কাল্পনিক অফিসিয়াল লোগো ব্যবহার করা হয়নি।
// প্রতিটি সংস্থায় নিজস্ব লোগো আপলোড করার সুবিধা রাখা হয়েছে।

export const ORGANIZATION_TYPES = {
  main: "মূল দল",
  affiliated: "অঙ্গ সংগঠন",
  associated: "সহযোগী সংগঠন",
  national: "জাতীয় ও সর্বজনীন",
};

export const ORGANIZATIONS = [
  {
    id: "bnp",
    nameBn: "বাংলাদেশ জাতীয়তাবাদী দল (বিএনপি)",
    nameEn: "Bangladesh Nationalist Party (BNP)",
    shortName: "বিএনপি",
    type: "main",
    typeLabel: "মূল দল",
    foundedYear: 1978,
    slogan: "বাংলাদেশি জাতীয়তাবাদ",
    description: "শহিদ রাষ্ট্রপতি জিয়াউর রহমান কর্তৃক ১ সেপ্টেম্বর ১৯৭৮ সালে প্রতিষ্ঠিত মূল রাজনৈতিক দল।",
    logoAsset: null,
    logoStatus: "placeholder",
    colors: {
      primary: "#006A4E",
      secondary: "#D72638",
      accent: "#C6A15B",
    },
  },
  {
    id: "jcd",
    nameBn: "বাংলাদেশ জাতীয়তাবাদী ছাত্রদল",
    nameEn: "Bangladesh Jatiyatabadi Chhatra Dal",
    shortName: "ছাত্রদল",
    type: "associated",
    typeLabel: "সহযোগী সংগঠন",
    foundedYear: 1979,
    slogan: "শিক্ষা, ঐক্য, প্রগতি",
    description: "বিএনপির ছাত্র সংগঠন, ১ জানুয়ারি ১৯৭৯ সালে প্রতিষ্ঠিত।",
    logoAsset: null,
    logoStatus: "placeholder",
    colors: {
      primary: "#006A4E",
      secondary: "#1B4F72",
      accent: "#C6A15B",
    },
  },
  {
    id: "jubo-dal",
    nameBn: "বাংলাদেশ জাতীয়তাবাদী যুবদল",
    nameEn: "Bangladesh Jatiyatabadi Jubo Dal",
    shortName: "যুবদল",
    type: "affiliated",
    typeLabel: "অঙ্গ সংগঠন",
    foundedYear: 1978,
    slogan: "যুবসমাজের ঐক্য ও শক্তি",
    description: "বিএনপির যুব শাখা, ২৭ অক্টোবর ১৯৭৮ সালে প্রতিষ্ঠিত।",
    logoAsset: null,
    logoStatus: "placeholder",
    colors: {
      primary: "#005E45",
      secondary: "#D72638",
      accent: "#D4AF37",
    },
  },
  {
    id: "swechchhasebak-dal",
    nameBn: "বাংলাদেশ জাতীয়তাবাদী স্বেচ্ছাসেবক দল",
    nameEn: "Bangladesh Jatiyatabadi Swechchhasebak Dal",
    shortName: "স্বেচ্ছাসেবক দল",
    type: "affiliated",
    typeLabel: "অঙ্গ সংগঠন",
    foundedYear: 1980,
    slogan: "মানবসেবা ও স্বেচ্ছাশ্রম",
    description: "বিএনপির স্বেচ্ছাসেবক সংগঠন, ১৯ আগস্ট ১৯৮০ সালে প্রতিষ্ঠিত।",
    logoAsset: null,
    logoStatus: "placeholder",
    colors: {
      primary: "#0A6C50",
      secondary: "#C0392B",
      accent: "#C6A15B",
    },
  },
  {
    id: "sramik-dal",
    nameBn: "বাংলাদেশ জাতীয়তাবাদী শ্রমিক দল",
    nameEn: "Bangladesh Jatiyatabadi Sramik Dal",
    shortName: "শ্রমিক দল",
    type: "associated",
    typeLabel: "সহযোগী সংগঠন",
    foundedYear: 1979,
    slogan: "শ্রমজীবী মানুষের অধিকার",
    description: "বিএনপির শ্রমিক সংগঠন, ২ মে ১৯৭৯ সালে প্রতিষ্ঠিত।",
    logoAsset: null,
    logoStatus: "placeholder",
    colors: {
      primary: "#006A4E",
      secondary: "#B8292F",
      accent: "#C6A15B",
    },
  },
  {
    id: "krishak-dal",
    nameBn: "বাংলাদেশ জাতীয়তাবাদী কৃষক দল",
    nameEn: "Bangladesh Jatiyatabadi Krishak Dal",
    shortName: "কৃষক দল",
    type: "affiliated",
    typeLabel: "অঙ্গ সংগঠন",
    foundedYear: 1980,
    slogan: "কৃষক বাঁচলে দেশ বাঁচবে",
    description: "বিএনপির কৃষক সংগঠন। প্রতিষ্ঠার তারিখ সংক্রান্ত নথিতে ১১ ও ৩০ ডিসেম্বর উভয়ের উল্লেখ রয়েছে।",
    logoAsset: null,
    logoStatus: "placeholder",
    colors: {
      primary: "#145A32",
      secondary: "#D72638",
      accent: "#C6A15B",
    },
  },
  {
    id: "mohila-dal",
    nameBn: "বাংলাদেশ জাতীয়তাবাদী মহিলা দল",
    nameEn: "Bangladesh Jatiyatabadi Mohila Dal",
    shortName: "মহিলা দল",
    type: "affiliated",
    typeLabel: "অঙ্গ সংগঠন",
    foundedYear: 1978,
    slogan: "নারীর মর্যাদা ও ক্ষমতায়ন",
    description: "বিএনপির নারী সংগঠন, ৯ সেপ্টেম্বর ১৯৭৮ সালে প্রতিষ্ঠিত।",
    logoAsset: null,
    logoStatus: "placeholder",
    colors: {
      primary: "#006A4E",
      secondary: "#B03060",
      accent: "#C6A15B",
    },
  },
  {
    id: "olama-dal",
    nameBn: "বাংলাদেশ জাতীয়তাবাদী ওলামা দল",
    nameEn: "Bangladesh Jatiyatabadi Olama Dal",
    shortName: "ওলামা দল",
    type: "affiliated",
    typeLabel: "অঙ্গ সংগঠন",
    foundedYear: null,
    slogan: "নৈতিকতা ও মূল্যবোধ",
    description: "বিএনপির ওলামা ও ধর্মীয় মূল্যবোধভিত্তিক অঙ্গ সংগঠন। (প্রতিষ্ঠা তারিখ যাচাইাধীন)",
    logoAsset: null,
    logoStatus: "placeholder",
    colors: {
      primary: "#0B5345",
      secondary: "#C6A15B",
      accent: "#D72638",
    },
  },
  {
    id: "jasas",
    nameBn: "জাতীয়তাবাদী সামাজিক সাংস্কৃতিক সংস্থা (জাসাস)",
    nameEn: "Jatiyatabadi Samajik Sangskritik Sangstha (JASAS)",
    shortName: "জাসাস",
    type: "affiliated",
    typeLabel: "অঙ্গ সংগঠন",
    foundedYear: 1978,
    slogan: "বাংলাদেশি সংস্কৃতি ও ঐতিহ্য",
    description: "বিএনপির সামাজিক ও সাংস্কৃতিক সংগঠন, ২৭ ডিসেম্বর ১৯৭৮ সালে প্রতিষ্ঠিত।",
    logoAsset: null,
    logoStatus: "placeholder",
    colors: {
      primary: "#006A4E",
      secondary: "#9C2F3E",
      accent: "#C6A15B",
    },
  },
  {
    id: "tanti-dal",
    nameBn: "বাংলাদেশ জাতীয়তাবাদী তাঁতী দল",
    nameEn: "Bangladesh Jatiyatabadi Tanti Dal",
    shortName: "তাঁতী দল",
    type: "affiliated",
    typeLabel: "অঙ্গ সংগঠন",
    foundedYear: 1980,
    slogan: "দেশীয় তাঁতশিল্পের বিকাশ",
    description: "বিএনপির তাঁতী সংগঠন, ১৮ ফেব্রুয়ারি ১৯৮০ সালে প্রতিষ্ঠিত।",
    logoAsset: null,
    logoStatus: "placeholder",
    colors: {
      primary: "#0E6251",
      secondary: "#D72638",
      accent: "#C6A15B",
    },
  },
  {
    id: "motsojibi-dal",
    nameBn: "বাংলাদেশ জাতীয়তাবাদী মৎস্যজীবী দল",
    nameEn: "Bangladesh Jatiyatabadi Motsojibi Dal",
    shortName: "মৎস্যজীবী দল",
    type: "affiliated",
    typeLabel: "অঙ্গ সংগঠন",
    foundedYear: null,
    slogan: "মৎস্যজীবী সমাজের কল্যাণ",
    description: "বিএনপির মৎস্যজীবী সংগঠন। (প্রতিষ্ঠা তারিখ যাচাইাধীন)",
    logoAsset: null,
    logoStatus: "placeholder",
    colors: {
      primary: "#0E5F55",
      secondary: "#D72638",
      accent: "#C6A15B",
    },
  },
  {
    id: "muktijoddha-dal",
    nameBn: "বাংলাদেশ জাতীয়তাবাদী মুক্তিযোদ্ধা দল",
    nameEn: "Bangladesh Jatiyatabadi Muktijoddha Dal",
    shortName: "মুক্তিযোদ্ধা দল",
    type: "affiliated",
    typeLabel: "অঙ্গ সংগঠন",
    foundedYear: 1992,
    slogan: "মুক্তিযুদ্ধের চেতনা ও সার্বভৌমত্ব",
    description: "মুক্তিযোদ্ধাদের সংগঠন, ২৫ আগস্ট ১৯৯২ সালে প্রতিষ্ঠিত।",
    logoAsset: null,
    logoStatus: "placeholder",
    colors: {
      primary: "#006A4E",
      secondary: "#D72638",
      accent: "#C6A15B",
    },
  },
];

export function getOrganizationById(id) {
  return ORGANIZATIONS.find((org) => org.id === id) || null;
}

export function getOrganizationName(id) {
  if (id === "national") return "জাতীয় ও সর্বজনীন দিবস";
  const org = getOrganizationById(id);
  return org ? org.nameBn : "বাংলাদেশ জাতীয়তাবাদী দল (বিএনপি)";
}

export function getOrganizationShortName(id) {
  if (id === "national") return "জাতীয় দিবস";
  const org = getOrganizationById(id);
  return org ? org.shortName : "বিএনপি";
}
