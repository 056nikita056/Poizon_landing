import logoImage from "@/shared/assets/images/photo_2026-05-02_17-55-36.jpg";

export const siteConfig = {
  brandName: "Steffan Shop",
  brandTagline: "Poizon · 1688 · Taobao · 95",
  telegramUrl: "https://t.me/steffan_n",
  reviewsUrl: "https://t.me/otzyvy_steffanshop",
  botUrl: "https://t.me/SteffanShopBot",
  channelUrl: "https://t.me/steffanshop",
  logoImage,
} as const;

export const navigationLinks = [
  { label: "Как заказать", href: "#how-to-order" },
  { label: "Poizon", href: "#what-is-poizon" },
  { label: "Доставка", href: "#delivery" },
  { label: "Оригинальность", href: "#legit-check" },
  { label: "Бренды", href: "#brands" },
  { label: "FAQ", href: "#faq" },
  { label: "Отзывы", href: "#reviews" },
] as const;
