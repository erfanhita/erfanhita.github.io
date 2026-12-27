import type { Lang } from "./siteContent";

export const CRYPTO_DONATION_WALLET = {
  currency: "USDT",
  currencyFull: "USDT (Tether)",
  network: "BNB Smart Chain",
  standard: "BEP20",
  walletProvider: "Trust Wallet",
  address: "0x8035a4dEbC778803934A343FF27a2C702eb70BcA",
  qrImage: {
    src: "/images/support/usdt-bep20-qr.webp",
    width: 420,
    height: 420,
  },
} as const;

export interface CryptoSupportCopy {
  eyebrow: string;
  heading: string;
  lead: string;
  currencyLabel: string;
  networkLabel: string;
  standardLabel: string;
  addressLabel: string;
  copyLabel: string;
  copiedLabel: string;
  copyFailedLabel: string;
  copiedAnnouncement: string;
  qrCaption: string;
  qrAlt: string;
  warningTitle: string;
  warningBody: string;
  manualNote: string;
}

export const CRYPTO_SUPPORT_COPY: Record<Lang, CryptoSupportCopy> = {
  en: {
    eyebrow: "OPTIONAL OPEN-SOURCE SUPPORT",
    heading: "Support Independent Development",
    lead: "Open-source tools like ARZHIVA, Rata, and SerpTect are built and maintained independently, free of ads or paywalls. If they save you time in your workflow, optional USDT contributions help fund ongoing maintenance and cross-platform testing.",
    currencyLabel: "Cryptocurrency",
    networkLabel: "Network",
    standardLabel: "Standard",
    addressLabel: "USDT (BEP20) Wallet Address",
    copyLabel: "Copy Address",
    copiedLabel: "Copied",
    copyFailedLabel: "Select & Copy",
    copiedAnnouncement: "USDT BEP20 wallet address copied to clipboard.",
    qrCaption: "Scan with Trust Wallet or any BEP20-compatible wallet",
    qrAlt: "QR code for USDT wallet address 0x8035a4dEbC778803934A343FF27a2C702eb70BcA on BNB Smart Chain (BEP20)",
    warningTitle: "Network Warning",
    warningBody:
      "Only send USDT via BNB Smart Chain (BEP20). Sending assets through another network may result in permanent loss of funds.",
    manualNote:
      "Direct wallet transfer only. This website does not track, detect, or verify transactions automatically.",
  },
  fa: {
    eyebrow: "حمایت اختیاری از پروژه‌های منبع‌باز",
    heading: "حمایت از توسعه مستقل پروژه‌های منبع‌باز",
    lead: "ابزارهای منبع‌باز مانند آرژیوا، رتا و سرپتکت به‌صورت مستقل، رایگان و بدون تبلیغات توسعه و نگهداری می‌شوند. اگر این ابزارها برای کار شما مفید بوده‌اند، می‌توانید به‌دلخواه با ارسال USDT از ادامه توسعه و تست آن‌ها حمایت کنید.",
    currencyLabel: "ارز دیجیتال",
    networkLabel: "شبکه انتقال",
    standardLabel: "استاندارد شبکه",
    addressLabel: "آدرس کیف پول USDT (شبکه BEP20)",
    copyLabel: "کپی آدرس",
    copiedLabel: "کپی شد",
    copyFailedLabel: "انتخاب و کپی",
    copiedAnnouncement: "آدرس کیف پول USDT روی شبکه BEP20 در کلیپ‌بورد کپی شد.",
    qrCaption: "اسکن مستقیم با Trust Wallet یا هر کیف پول سازگار با BEP20",
    qrAlt: "کد QR آدرس کیف پول USDT روی شبکه BNB Smart Chain (BEP20): 0x8035a4dEbC778803934A343FF27a2C702eb70BcA",
    warningTitle: "هشدار شبکه انتقال",
    warningBody:
      "فقط USDT را از طریق شبکه BNB Smart Chain (استاندارد BEP20) ارسال کنید. ارسال دارایی از طریق هر شبکه دیگری ممکن است باعث از دست رفتن دائمی وجوه شود.",
    manualNote:
      "انتقال به‌صورت مستقیم به کیف پول انجام می‌شود؛ این وب‌سایت هیچ تراکنشی را به‌صورت خودکار ردیابی یا تایید نمی‌کند.",
  },
};
