import { format, isValid, parseISO } from "date-fns";

const BN_DIGITS = ["০", "১", "২", "৩", "৪", "৫", "৬", "৭", "৮", "৯"];

export const BN_MONTHS = [
  "জানুয়ারি",
  "ফেব্রুয়ারি",
  "মার্চ",
  "এপ্রিল",
  "মে",
  "জুন",
  "জুলাই",
  "আগস্ট",
  "সেপ্টেম্বর",
  "অক্টোবর",
  "নভেম্বর",
  "ডিসেম্বর",
];

export const BN_MONTHS_SHORT = [
  "জানু",
  "ফেব্রু",
  "মার্চ",
  "এপ্রিল",
  "মে",
  "জুন",
  "জুলাই",
  "আগস্ট",
  "সেপ্টে",
  "অক্টো",
  "নভে",
  "ডিসে",
];

export const BN_WEEKDAYS = [
  "রবিবার",
  "সোমবার",
  "মঙ্গলবার",
  "বুধবার",
  "বৃহস্পতিবার",
  "শুক্রবার",
  "শনিবার",
];

export const BN_WEEKDAYS_SHORT = [
  "রবি",
  "সোম",
  "মঙ্গল",
  "বুধ",
  "বৃহঃ",
  "শুক্র",
  "শনি",
];

export function toBnNumber(value) {
  if (value === null || value === undefined) return "";
  return String(value).replace(/\d/g, (digit) => BN_DIGITS[Number(digit)]);
}

export function formatBnDayMonth(day, month) {
  const monthName = BN_MONTHS[(month || 1) - 1] || "";
  return `${toBnNumber(day)} ${monthName}`;
}

export function formatBnFullDate(dateInput) {
  if (!dateInput) return "";
  let d = dateInput;
  if (typeof dateInput === "string") {
    d = dateInput.includes("T") ? parseISO(dateInput) : new Date(dateInput);
  }
  if (!isValid(d)) return "";
  const day = d.getDate();
  const month = d.getMonth() + 1;
  const year = d.getFullYear();
  return `${toBnNumber(day)} ${BN_MONTHS[month - 1]} ${toBnNumber(year)}`;
}

export function formatBnDateTime(dateInput) {
  if (!dateInput) return "";
  const d = typeof dateInput === "string" ? parseISO(dateInput) : dateInput;
  if (!isValid(d)) return "";
  const datePart = formatBnFullDate(d);
  const hour24 = d.getHours();
  const minute = String(d.getMinutes()).padStart(2, "0");
  const period =
    hour24 < 6
      ? "রাত"
      : hour24 < 12
      ? "সকাল"
      : hour24 < 15
      ? "দুপুর"
      : hour24 < 18
      ? "বিকাল"
      : hour24 < 20
      ? "সন্ধ্যা"
      : "রাত";
  const hour12 = hour24 % 12 === 0 ? 12 : hour24 % 12;
  return `${datePart}, ${period} ${toBnNumber(hour12)}:${toBnNumber(minute)}`;
}

export function formatBytesBn(bytes) {
  if (!bytes || bytes <= 0) return "০ বাইট";
  if (bytes < 1024) return `${toBnNumber(bytes)} বাইট`;
  if (bytes < 1024 * 1024) {
    return `${toBnNumber((bytes / 1024).toFixed(1))} কেবি`;
  }
  return `${toBnNumber((bytes / (1024 * 1024)).toFixed(2))} এমবি`;
}

export function getIsoDateString(date = new Date()) {
  return format(date, "yyyy-MM-dd");
}

export function generateId(prefix = "id") {
  if (typeof crypto !== "undefined" && crypto.randomUUID) {
    return `${prefix}_${crypto.randomUUID().slice(0, 8)}`;
  }
  return `${prefix}_${Date.now().toString(36)}_${Math.random()
    .toString(36)
    .slice(2, 7)}`;
}

export function safeFilename(name = "poster") {
  return String(name)
    .trim()
    .replace(/[<>:"/\\|?*\x00-\x1F]/g, "")
    .replace(/\s+/g, "-")
    .slice(0, 80) || "bnp-poster";
}

export const CANVAS_PRESETS = {
  portrait: {
    id: "portrait",
    label: "পোর্ট্রেট (৪:৫)",
    shortLabel: "৪:৫",
    width: 1080,
    height: 1350,
    description: "ফেসবুক ফিড ও প্রিন্ট পোস্টারের জন্য আদর্শ",
  },
  square: {
    id: "square",
    label: "বর্গাকার (১:১)",
    shortLabel: "১:১",
    width: 1080,
    height: 1080,
    description: "ইনস্টাগ্রাম ও ফেসবুক পোস্টের জন্য উপযোগী",
  },
  story: {
    id: "story",
    label: "স্টোরি / রিল (৯:১৬)",
    shortLabel: "৯:১৬",
    width: 1080,
    height: 1920,
    description: "স্টোরি, স্ট্যাটাস ও মোবাইল ফুল-স্ক্রিন",
  },
  landscape: {
    id: "landscape",
    label: "ল্যান্ডস্কেপ (১.৯১:১)",
    shortLabel: "ল্যান্ডস্কেপ",
    width: 1200,
    height: 628,
    description: "শেয়ার লিংক, পোস্ট ও নিউজ কার্ড",
  },
  cover: {
    id: "cover",
    label: "ফেসবুক কভার (১৬৪০×৬২৪)",
    shortLabel: "কভার",
    width: 1640,
    height: 624,
    description: "ফেসবুক পেজ ও প্রোফাইল ব্যানার",
  },
  festoon: {
    id: "festoon",
    label: "ফেস্টুন (২:৩ • ১০৮০×১৬২০)",
    shortLabel: "ফেস্টুন",
    width: 1080,
    height: 1620,
    description: "রাস্তা, মঞ্চ ও প্রতিষ্ঠাবার্ষিকী ফেস্টুন (৩×৫ ফুট অনুপাত)",
  },
  "banner-wide": {
    id: "banner-wide",
    label: "স্ট্রিট / র‍্যালি ব্যানার (৩:১)",
    shortLabel: "ব্যানার ৩:১",
    width: 1600,
    height: 533,
    description: "র‍্যালি, কর্মী সম্মেলন ও আলোচনা সভার প্রশস্ত ব্যানার (১০×৩ / ১২×৩ ফুট)",
  },
  "gate-banner": {
    id: "gate-banner",
    label: "গেইট / তোরণ ব্যানার (৪:১)",
    shortLabel: "তোরণ ৪:১",
    width: 1800,
    height: 450,
    description: "অনুষ্ঠানের তোরণ ও প্রধান গেইটের উপরের ব্যানার (১৮×৩ ফুট অনুপাত)",
  },
  virtual: {
    id: "virtual",
    label: "ভার্চুয়াল ব্যানার (১৬:৯)",
    shortLabel: "১৬:৯",
    width: 1280,
    height: 720,
    description: "লাইভ আলোচনা সভা, ওয়েবিনার ও ইউটিউব থাম্বনেইল",
  },
  "gate-composite": {
    id: "gate-composite",
    label: "পূর্ণাঙ্গ তোরণ সেট (১৮×৩ + ১০×৩ ফুট)",
    shortLabel: "তোরণ সেট",
    width: 1600,
    height: 980,
    description: "উপরের গেইট ব্যানার ও দুই পাশের পিলার ফেস্টুনের সমন্বিত সেট",
  },
};

export function getPresetByRatio(ratioId) {
  return CANVAS_PRESETS[ratioId] || CANVAS_PRESETS.portrait;
}
