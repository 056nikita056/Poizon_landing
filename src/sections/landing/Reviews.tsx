import { motion } from "motion/react";
import { useInView } from "motion/react";
import { useRef } from "react";
import { siteConfig } from "@/shared/config/site";
import reviewAlexandra from "@/shared/assets/reviews/review-alexandra.jpeg";
import reviewNormcore from "@/shared/assets/reviews/IMG_8373.jpg";
import reviewAllena from "@/shared/assets/reviews/review-viktoria.jpeg";
import reviewKirill from "@/shared/assets/reviews/review-kirill.jpeg";
import reviewViktor from "@/shared/assets/reviews/review-viktor.jpeg";
import reviewViktoria from "@/shared/assets/reviews/IMG_8371.jpg";

const reviews = [
  {
    name: "Александра Турхан",
    time: "2 дня назад",
    text: "Заказала Air Jordan 1 с Poizon, пришло за 14 дней. Оригинал, с сертификатом и QR-кодом. Всё как обещали 🔥",
    avatar: reviewAlexandra,
    avatarPosition: "center 32%",
  },
  {
    name: "normcore",
    time: "5 дней назад",
    text: "Заказал New Balance 550, всё пришло аккуратно и без лишних вопросов. По срокам и стоимости сориентировали чётко.",
    avatar: reviewNormcore,
    avatarPosition: "center 18%",
  },
  {
    name: "aaaalllena",
    time: "1 неделю назад",
    text: "Уже 3-й заказ через Steffan Shop. Всегда оригинал, понятная стоимость, никаких сюрпризов. Рекомендую 👍",
    avatar: reviewAllena,
    avatarPosition: "center 24%",
  },
  {
    name: "Кирилл",
    time: "2 недели назад",
    text: "Заказал The North Face через 1688. Пришло быстро, комплектация полная. Менеджер всегда на связи в Telegram.",
    avatar: reviewKirill,
    avatarPosition: "center 26%",
  },
  {
    name: "Виктор",
    time: "3 недели назад",
    text: "Bravo! Salomon XT-6 с Poizon — всё оригинальное, доставка 16 дней. Стоимость прозрачная, без скрытых платежей.",
    avatar: reviewViktor,
    avatarPosition: "center 22%",
  },
  {
    name: "Виктория К.",
    time: "1 месяц назад",
    text: "Купила Adidas Samba, очень довольна! Помогли выбрать размер по китайской таблице, всё подошло идеально 😍",
    avatar: reviewViktoria,
    avatarPosition: "center 18%",
  },
];

export function Reviews() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="reviews" ref={ref} className="relative py-24 lg:py-32"
      style={{ background: "linear-gradient(180deg, #080808 0%, #060a0a 50%, #080808 100%)" }}>
      <div className="absolute top-0 left-0 right-0 h-px"
        style={{ background: "linear-gradient(90deg, transparent, rgba(0,200,200,0.3), transparent)" }} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-14"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full mb-5"
            style={{
              background: "rgba(0,200,200,0.1)",
              border: "1px solid rgba(0,200,200,0.25)",
            }}>
            <span style={{ color: "#00C8C8", fontSize: "0.75rem", fontFamily: "'Inter', sans-serif", fontWeight: 600, letterSpacing: "0.08em" }}>
              ОТЗЫВЫ И ДОВЕРИЕ
            </span>
          </div>

          <h2 className="text-white mb-4"
            style={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontWeight: 700,
              fontSize: "clamp(1.8rem, 3.5vw, 2.8rem)",
              lineHeight: "1.15",
              letterSpacing: "-0.02em",
            }}>
            Реальные заказы,{" "}
            <span style={{ color: "#00C8C8" }}>реальные отзывы</span>
          </h2>
          <p style={{ color: "rgba(255,255,255,0.5)", fontFamily: "'Inter', sans-serif", fontSize: "1rem", maxWidth: "500px", margin: "0 auto" }}>
            Сотни довольных клиентов уже получили свои заказы. Читайте отзывы в Telegram-канале.
          </p>
        </motion.div>

        {/* Reviews grid - Telegram bubble style */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mb-10">
          {reviews.map((r, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="p-5 rounded-2xl rounded-tl-none transition-all duration-300"
              style={{
                background: "rgba(0,200,200,0.05)",
                border: "1px solid rgba(0,200,200,0.12)",
              }}
              onMouseEnter={(e) => {
                const el = e.currentTarget as HTMLElement;
                el.style.background = "rgba(0,200,200,0.08)";
                el.style.border = "1px solid rgba(0,200,200,0.25)";
                el.style.transform = "translateY(-3px)";
              }}
              onMouseLeave={(e) => {
                const el = e.currentTarget as HTMLElement;
                el.style.background = "rgba(0,200,200,0.05)";
                el.style.border = "1px solid rgba(0,200,200,0.12)";
                el.style.transform = "translateY(0)";
              }}
            >
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-2">
                  <img
                    src={r.avatar}
                    alt={r.name}
                    className="w-10 h-10 rounded-full object-cover"
                    style={{
                      border: "1px solid rgba(0,200,200,0.28)",
                      boxShadow: "0 0 0 2px rgba(0,200,200,0.08)",
                      objectPosition: r.avatarPosition,
                    }}
                  />
                  <div>
                    <div style={{ color: "#fff", fontFamily: "'Inter', sans-serif", fontWeight: 600, fontSize: "0.85rem" }}>
                      {r.name}
                    </div>
                    <div style={{ color: "rgba(255,255,255,0.35)", fontFamily: "'Inter', sans-serif", fontSize: "0.72rem" }}>
                      {r.time}
                    </div>
                  </div>
                </div>
                <span style={{ color: "#00C8C8", fontSize: "0.8rem" }}>✓</span>
              </div>
              <p style={{
                color: "rgba(255,255,255,0.75)",
                fontFamily: "'Inter', sans-serif",
                fontSize: "0.875rem",
                lineHeight: "1.6",
              }}>
                {r.text}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Trust indicators */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="flex flex-wrap items-center justify-center gap-4 mb-8"
        >
          {[
            { icon: "📋", label: "Реальные заказы" },
            { icon: "👤", label: "Поддержка менеджера" },
            { icon: "💰", label: "Прозрачный расчёт" },
            { icon: "🔄", label: "Сопровождение заказа" },
          ].map((item, i) => (
            <div key={i} className="flex items-center justify-center gap-2 rounded-full px-[16px] py-[8px] min-w-[220px]"
              style={{
                background: "rgba(255,255,255,0.04)",
                border: "1px solid rgba(255,255,255,0.08)",
              }}>
              <span>{item.icon}</span>
              <span style={{ color: "rgba(255,255,255,0.6)", fontFamily: "'Inter', sans-serif", fontSize: "0.8rem" }}>
                {item.label}
              </span>
            </div>
          ))}
        </motion.div>

        <div className="text-center">
          <a
            href={siteConfig.reviewsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl transition-all duration-300"
            style={{
              background: "rgba(0,200,200,0.08)",
              border: "1px solid rgba(0,200,200,0.3)",
              color: "#00C8C8",
              fontFamily: "'Inter', sans-serif",
              fontWeight: 600,
              fontSize: "0.95rem",
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLElement).style.background = "rgba(0,200,200,0.15)";
              (e.currentTarget as HTMLElement).style.transform = "translateY(-2px)";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLElement).style.background = "rgba(0,200,200,0.08)";
              (e.currentTarget as HTMLElement).style.transform = "translateY(0)";
            }}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.562 8.248l-2.018 9.51c-.148.666-.543.828-1.099.515l-3.038-2.238-1.466 1.41c-.162.162-.298.298-.611.298l.218-3.084 5.62-5.078c.244-.218-.054-.338-.38-.12L6.46 14.388l-2.99-.935c-.65-.203-.663-.65.136-.962l11.682-4.502c.542-.196 1.016.12.838.96l-.564-.701z"/>
            </svg>
            Посмотреть все отзывы
          </a>
        </div>
      </div>
    </section>
  );
}
