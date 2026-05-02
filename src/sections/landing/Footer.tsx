import { navigationLinks, siteConfig } from "@/shared/config/site";

const footerLinks = [
  {
    title: "Telegram",
    links: [
      { label: "Оформить заказ (@steffan_n)", href: siteConfig.telegramUrl },
      { label: "Отзывы (@otzyvy_steffanshop)", href: siteConfig.reviewsUrl },
      { label: "Бот-калькулятор", href: siteConfig.botUrl },
      { label: "Telegram-канал", href: siteConfig.channelUrl },
    ],
  },
  {
    title: "Навигация",
    links: [
      { label: "Как заказать", href: navigationLinks[0].href },
      { label: "Что такое Poizon", href: navigationLinks[1].href },
      { label: "Доставка", href: navigationLinks[2].href },
      { label: "Оригинальность", href: navigationLinks[3].href },
    ],
  },
  {
    title: "Информация",
    links: [
      { label: "Бренды", href: "#brands" },
      { label: "FAQ", href: "#faq" },
      { label: "Отзывы", href: "#reviews" },
      { label: "Instagram", href: "#" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="relative pt-16 pb-8"
      style={{
        background: "#050505",
        borderTop: "1px solid rgba(0,200,200,0.1)",
      }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand column */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-4">
              <img src={siteConfig.logoImage} alt={siteConfig.brandName} className="w-12 h-12 rounded-full object-cover"
                style={{ border: "1.5px solid rgba(0,200,200,0.35)" }} />
              <div>
                <div style={{
                  color: "#fff",
                  fontFamily: "'Space Grotesk', sans-serif",
                  fontWeight: 700,
                  fontSize: "1rem",
                }}>
                  STEFFAN <span style={{ color: "#00C8C8" }}>SHOP</span>
                </div>
                <div style={{
                  color: "rgba(0,200,200,0.7)",
                  fontFamily: "'Inter', sans-serif",
                  fontSize: "0.72rem",
                }}>
                  {siteConfig.brandTagline}
                </div>
              </div>
            </div>
            <p style={{
              color: "rgba(255,255,255,0.45)",
              fontFamily: "'Inter', sans-serif",
              fontSize: "0.85rem",
              lineHeight: "1.65",
              marginBottom: "16px",
            }}>
              Помогаем безопасно и удобно заказать товары с Poizon и других китайских площадок с доставкой в Россию.
            </p>

            {/* Social icons */}
            <div className="flex gap-3">
              {[
                { label: "TG", href: siteConfig.telegramUrl },
                { label: "IG", href: "#" },
                { label: "VK", href: "#" },
              ].map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center w-9 h-9 rounded-lg transition-all duration-200"
                  style={{
                    background: "rgba(0,200,200,0.08)",
                    border: "1px solid rgba(0,200,200,0.15)",
                    color: "rgba(0,200,200,0.7)",
                    fontFamily: "'Inter', sans-serif",
                    fontWeight: 700,
                    fontSize: "0.7rem",
                  }}
                  onMouseEnter={(e) => {
                    const el = e.currentTarget as HTMLElement;
                    el.style.background = "rgba(0,200,200,0.2)";
                    el.style.color = "#00C8C8";
                  }}
                  onMouseLeave={(e) => {
                    const el = e.currentTarget as HTMLElement;
                    el.style.background = "rgba(0,200,200,0.08)";
                    el.style.color = "rgba(0,200,200,0.7)";
                  }}
                >
                  {s.label}
                </a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {footerLinks.map((col) => (
            <div key={col.title}>
              <h4 className="mb-4"
                style={{
                  color: "#fff",
                  fontFamily: "'Space Grotesk', sans-serif",
                  fontWeight: 700,
                  fontSize: "0.85rem",
                  letterSpacing: "0.05em",
                }}>
                {col.title}
              </h4>
              <ul className="flex flex-col gap-2.5">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      target={link.href.startsWith("http") ? "_blank" : "_self"}
                      rel="noopener noreferrer"
                      className="transition-colors duration-200"
                      style={{
                        color: "rgba(255,255,255,0.45)",
                        fontFamily: "'Inter', sans-serif",
                        fontSize: "0.875rem",
                      }}
                      onMouseEnter={(e) => {
                        (e.currentTarget as HTMLElement).style.color = "#00C8C8";
                      }}
                      onMouseLeave={(e) => {
                        (e.currentTarget as HTMLElement).style.color = "rgba(255,255,255,0.45)";
                      }}
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4"
          style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }}>
          <p style={{
            color: "rgba(255,255,255,0.25)",
            fontFamily: "'Inter', sans-serif",
            fontSize: "0.78rem",
          }}>© 2026 Steffan Shop. Посредник по заказу товаров из Китая. Не является официальным представителем брендов.</p>
          <p style={{
            color: "rgba(255,255,255,0.2)",
            fontFamily: "'Inter', sans-serif",
            fontSize: "0.75rem",
          }}>
            Товары стоимостью выше 200€ могут облагаться таможенным налогом.
          </p>
        </div>
      </div>
    </footer>
  );
}
