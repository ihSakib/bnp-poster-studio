import { Hind_Siliguri, Noto_Sans_Bengali, Inter } from "next/font/google";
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
    "বাংলাদেশ জাতীয়তাবাদী দল (বিএনপি) ও এর অঙ্গ-সহযোগী সংগঠনের জন্য টেমপ্লেট-ভিত্তিক বাংলা পোস্টার তৈরির আধুনিক ও নিরাপদ ব্রাউজার-ভিত্তিক স্টুডিও।",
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
      className={`${hindSiliguri.variable} ${notoSansBengali.variable} ${inter.variable} h-full`}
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
