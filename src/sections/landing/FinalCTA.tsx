import { motion } from "motion/react";
import { useInView } from "motion/react";
import { useRef } from "react";
import { siteConfig } from "@/shared/config/site";

export function FinalCTA() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section ref={ref} className="relative py-24 lg:py-36 overflow-hidden"
      style={{ background: "#080808" }}>
      <div className="absolute top-0 left-0 right-0 h-px"
        style={{ background: "linear-gradient(90deg, transparent, rgba(0,200,200,0.3), transparent)" }} />

      {/* Glow bg */}
      <div className="absolute inset-0 pointer-events-none"
        style={{
          background: `
            radial-gradient(ellipse 80% 60% at 50% 50%, rgba(0,200,200,0.1) 0%, transparent 70%),
            radial-gradient(ellipse 40% 40% at 50% 50%, rgba(0,100,200,0.06) 0%, transparent 60%)
          `,
        }} />

      {/* Grid pattern */}
      <div className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: `
            linear-gradient(rgba(0,200,200,0.5) 1px, transparent 1px),
            linear-gradient(90deg, rgba(0,200,200,0.5) 1px, transparent 1px)
          `,
          backgroundSize: "50px 50px",
        }} />

      {/* Floating particles */}
      {[...Array(8)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full"
          style={{
            width: "3px",
            height: "3px",
            background: "#00C8C8",
            left: 15 + i * 10 + "%",
            top: 20 + (i % 3) * 25 + "%",
            opacity: 0.4,
          }}
          animate={{ y: [0, -15, 0], opacity: [0.2, 0.6, 0.2] }}
          transition={{ duration: 2 + i * 0.3, repeat: Infinity, delay: i * 0.4 }}
        />
      ))}

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full mb-6"
            style={{
              background: "rgba(0,200,200,0.1)",
              border: "1px solid rgba(0,200,200,0.25)",
            }}>
            <span style={{ color: "#00C8C8", fontSize: "0.75rem", fontFamily: "'Inter', sans-serif", fontWeight: 600, letterSpacing: "0.08em" }}>
              ГОТОВЫ ПОМОЧЬ ПРЯМО СЕЙЧАС
            </span>
          </div>

          <h2 className="text-white mb-5"
            style={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontWeight: 700,
              fontSize: "clamp(2rem, 4.5vw, 3.5rem)",
              lineHeight: "1.1",
              letterSpacing: "-0.02em",
            }}>
            Хотите заказать товар из Китая{" "}
            <span style={{
              background: "linear-gradient(90deg, #00C8C8, #00FFFF)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}>
              без лишних сложностей?
            </span>
          </h2>

          <p className="mb-10"
            style={{
              color: "rgba(255,255,255,0.6)",
              fontFamily: "'Inter', sans-serif",
              fontSize: "clamp(0.95rem, 1.5vw, 1.1rem)",
              lineHeight: "1.7",
              maxWidth: "560px",
              margin: "0 auto 40px",
            }}>
            Напишите менеджеру в Telegram — рассчитаем стоимость, подскажем по товару и поможем оформить заказ.
          </p>

          <div className="flex flex-col sm:flex-row flex-wrap justify-center gap-4">
            <a
              href={siteConfig.telegramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 px-8 py-4 rounded-xl transition-all duration-300 flex-1"
              style={{
                background: "linear-gradient(135deg, #00C8C8, #007878)",
                color: "#fff",
                fontFamily: "'Inter', sans-serif",
                fontWeight: 700,
                fontSize: "1.05rem",
                boxShadow: "0 0 40px rgba(0,200,200,0.5), 0 8px 30px rgba(0,0,0,0.4)",
                textAlign: "center",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.boxShadow = "0 0 60px rgba(0,200,200,0.8), 0 12px 40px rgba(0,0,0,0.4)";
                (e.currentTarget as HTMLElement).style.transform = "translateY(-3px) scale(1.02)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.boxShadow = "0 0 40px rgba(0,200,200,0.5), 0 8px 30px rgba(0,0,0,0.4)";
                (e.currentTarget as HTMLElement).style.transform = "translateY(0) scale(1)";
              }}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.562 8.248l-2.018 9.51c-.148.666-.543.828-1.099.515l-3.038-2.238-1.466 1.41c-.162.162-.298.298-.611.298l.218-3.084 5.62-5.078c.244-.218-.054-.338-.38-.12L6.46 14.388l-2.99-.935c-.65-.203-.663-.65.136-.962l11.682-4.502c.542-.196 1.016.12.838.96l-.564-.701z"/>
              </svg>
              Оформить заказ
            </a>

            <a
              href={siteConfig.botUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 px-8 py-4 rounded-xl transition-all duration-300 flex-1"
              style={{
                background: "rgba(0,200,200,0.08)",
                border: "1.5px solid rgba(0,200,200,0.4)",
                color: "#00C8C8",
                fontFamily: "'Inter', sans-serif",
                fontWeight: 600,
                fontSize: "1.05rem",
                textAlign: "center",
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
              Рассчитать стоимость
            </a>

            <a
              href={siteConfig.reviewsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 px-8 py-4 rounded-xl transition-all duration-300 flex-1"
              style={{
                background: "rgba(255,255,255,0.04)",
                border: "1px solid rgba(255,255,255,0.1)",
                color: "rgba(255,255,255,0.7)",
                fontFamily: "'Inter', sans-serif",
                fontWeight: 500,
                fontSize: "1.05rem",
                textAlign: "center",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.background = "rgba(255,255,255,0.08)";
                (e.currentTarget as HTMLElement).style.transform = "translateY(-2px)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.background = "rgba(255,255,255,0.04)";
                (e.currentTarget as HTMLElement).style.transform = "translateY(0)";
              }}
            >
              ⭐ Отзывы клиентов
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
