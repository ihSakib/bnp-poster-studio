import {
  Hind_Siliguri,
  Noto_Sans_Bengali,
  Anek_Bangla,
  Baloo_Da_2,
  Tiro_Bangla,
  Inter,
} from "next/font/google";
import "./globals.css";
import { AppProviders } from "@/components/layout/AppProviders";
import { AppShell } from "@/components/layout/AppShell";

const hindSiliguri = Hind_Siliguri({
  subsets: ["bengali", "latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-hind-siliguri",
  display: "swap",
});

const notoSansBengali = Noto_Sans_Bengali({
  subsets: ["bengali", "latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-noto-bengali",
  display: "swap",
});

const anekBangla = Anek_Bangla({
  subsets: ["bengali", "latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-anek-bangla",
  display: "swap",
});

const balooDa2 = Baloo_Da_2({
  subsets: ["bengali", "latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-baloo-da-2",
  display: "swap",
});

const tiroBangla = Tiro_Bangla({
  subsets: ["bengali", "latin"],
  weight: ["400"],
  variable: "--font-tiro-bangla",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata = {
  title: {
    default: "বিএনপি পোস্টার স্টুডিও — আপনার পরিচয়ে, আপনার পছন্দের পোস্টার",
    template: "%s | বিএনপি পোস্টার স্টুডিও",
  },
  description:
    "বাংলাদেশ জাতীয়তাবাদী দল (বিএনপি) ও এর অঙ্গ-সহযোগী সংগঠনের জন্য ব্যানার, ফেস্টুন, নির্বাচনী পোস্টার ও স্মরণ কার্ড তৈরির আধুনিক ব্রাউজার-ভিত্তিক স্টুডিও।",
};

const themeScript = `
(function() {
  try {
    var raw = localStorage.getItem('bnpps_settings');
    var theme = raw ? (JSON.parse(raw).theme || 'light') : 'light';
    var prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    if (theme === 'dark' || (theme === 'system' && prefersDark)) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  } catch (e) {}
})();
`;

export default function RootLayout({ children }) {
  return (
    <html
      lang="bn"
      suppressHydrationWarning
      className={`${hindSiliguri.variable} ${notoSansBengali.variable} ${anekBangla.variable} ${balooDa2.variable} ${tiroBangla.variable} ${inter.variable} h-full`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="min-h-full bg-background text-foreground antialiased">
        <AppProviders>
          <AppShell>{children}</AppShell>
        </AppProviders>
      </body>
    </html>
  );
}
