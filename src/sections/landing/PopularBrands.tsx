import { motion } from "motion/react";
import { useInView } from "motion/react";
import { useRef } from "react";
import { siteConfig } from "@/shared/config/site";

const brands = [
  "Nike", "Adidas", "Jordan", "New Balance", "Asics", "Puma",
  "Salomon", "Arc'teryx", "The North Face", "Stone Island",
  "Balenciaga", "Dior", "Off-White", "Supreme", "Kith",
];

const brandsDouble = [...brands, ...brands];

export function PopularBrands() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="brands" ref={ref} className="relative isolate py-10 lg:py-14 overflow-hidden"
      style={{ background: "#070707" }}>
      {/* Dark gradient background */}
      <div className="absolute inset-0 pointer-events-none z-0"
        style={{
          background: `
            radial-gradient(ellipse 80% 60% at 50% 50%, rgba(0,200,200,0.06) 0%, transparent 70%),
            linear-gradient(180deg, #080808 0%, #050505 50%, #080808 100%)
          `,
        }} />

      <div className="absolute top-0 left-0 right-0 h-px pointer-events-none z-0"
        style={{ background: "linear-gradient(90deg, transparent, rgba(0,200,200,0.3), transparent)" }} />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full mb-5"
            style={{
              background: "rgba(0,200,200,0.1)",
              border: "1px solid rgba(0,200,200,0.25)",
            }}>
            <span style={{ color: "#00C8C8", fontSize: "0.75rem", fontFamily: "'Inter', sans-serif", fontWeight: 600, letterSpacing: "0.08em" }}>
              ПОПУЛЯРНЫЕ БРЕНДЫ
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
            Популярные бренды, которые{" "}
            <span style={{ color: "#00C8C8" }}>можно заказать</span>
          </h2>

          <p style={{
            color: "rgba(255,255,255,0.5)",
            fontFamily: "'Inter', sans-serif",
            fontSize: "1rem",
            maxWidth: "560px",
            margin: "0 auto",
            lineHeight: "1.65",
          }}>
            Поможем найти и доставить кроссовки, одежду и аксессуары популярных fashion- и sneaker-брендов.
          </p>
        </motion.div>
      </div>

      <div className="relative z-10">
        {/* Marquee row 1 */}
        <div className="relative overflow-hidden mb-4">
          <div
            className="flex gap-3"
            style={{
              animation: "marquee 30s linear infinite",
              width: "max-content",
              willChange: "transform",
            }}
          >
            {brandsDouble.map((brand, i) => (
              <div
                key={`${brand}-${i}`}
                className="flex-shrink-0 px-5 py-3 rounded-xl transition-all duration-300 cursor-default"
                style={{
                  background: "rgba(255,255,255,0.04)",
                  border: "1px solid rgba(255,255,255,0.08)",
                  color: "rgba(255,255,255,0.7)",
                  fontFamily: "'Space Grotesk', sans-serif",
                  fontWeight: 600,
                  fontSize: "0.95rem",
                  whiteSpace: "nowrap",
                }}
                onMouseEnter={(e) => {
                  const el = e.currentTarget as HTMLElement;
                  el.style.background = "rgba(0,200,200,0.1)";
                  el.style.border = "1px solid rgba(0,200,200,0.3)";
                  el.style.color = "#00C8C8";
                  el.style.boxShadow = "0 0 20px rgba(0,200,200,0.2)";
                }}
                onMouseLeave={(e) => {
                  const el = e.currentTarget as HTMLElement;
                  el.style.background = "rgba(255,255,255,0.04)";
                  el.style.border = "1px solid rgba(255,255,255,0.08)";
                  el.style.color = "rgba(255,255,255,0.7)";
                  el.style.boxShadow = "none";
                }}
              >
                {brand}
              </div>
            ))}
          </div>
        </div>

        {/* Marquee row 2 - reverse */}
        <div className="relative overflow-hidden mb-8">
          <div
            className="flex gap-3"
            style={{
              animation: "marqueeReverse 25s linear infinite",
              width: "max-content",
              willChange: "transform",
            }}
          >
            {[...brandsDouble].reverse().map((brand, i) => (
              <div
                key={`${brand}-reverse-${i}`}
                className="flex-shrink-0 px-5 py-3 rounded-xl cursor-default transition-all duration-300"
                style={{
                  background: "rgba(0,200,200,0.04)",
                  border: "1px solid rgba(0,200,200,0.1)",
                  color: "rgba(0,200,200,0.6)",
                  fontFamily: "'Space Grotesk', sans-serif",
                  fontWeight: 600,
                  fontSize: "0.95rem",
                  whiteSpace: "nowrap",
                }}
                onMouseEnter={(e) => {
                  const el = e.currentTarget as HTMLElement;
                  el.style.background = "rgba(0,200,200,0.12)";
                  el.style.color = "#00C8C8";
                  el.style.boxShadow = "0 0 20px rgba(0,200,200,0.2)";
                }}
                onMouseLeave={(e) => {
                  const el = e.currentTarget as HTMLElement;
                  el.style.background = "rgba(0,200,200,0.04)";
                  el.style.color = "rgba(0,200,200,0.6)";
                  el.style.boxShadow = "none";
                }}
              >
                {brand}
              </div>
            ))}
          </div>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.7, delay: 0.4 }}
        className="relative z-10 text-center"
      >
        <div className="mb-3" style={{ color: "rgba(255,255,255,0.4)", fontFamily: "'Inter', sans-serif", fontSize: "0.85rem" }}>
          Steffan Shop не является официальным представителем брендов. Помогаем с заказом как посредник.
        </div>
        <a
          href={siteConfig.telegramUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl transition-all duration-300"
          style={{
            background: "linear-gradient(135deg, #00C8C8, #007878)",
            color: "#fff",
            fontFamily: "'Inter', sans-serif",
            fontWeight: 600,
            fontSize: "0.95rem",
            boxShadow: "0 0 30px rgba(0,200,200,0.4)",
          }}
          onMouseEnter={(e) => {
            (e.currentTarget as HTMLElement).style.boxShadow = "0 0 40px rgba(0,200,200,0.7)";
            (e.currentTarget as HTMLElement).style.transform = "translateY(-2px)";
          }}
          onMouseLeave={(e) => {
            (e.currentTarget as HTMLElement).style.boxShadow = "0 0 30px rgba(0,200,200,0.4)";
            (e.currentTarget as HTMLElement).style.transform = "translateY(0)";
          }}
        >
          Подобрать товар
        </a>
      </motion.div>

      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        @keyframes marqueeReverse {
          0% { transform: translateX(-50%); }
          100% { transform: translateX(0); }
        }
      `}</style>
    </section>
  );
}
