import { motion } from "motion/react";
import { useInView } from "motion/react";
import { useRef } from "react";
import qrImg from "@/shared/assets/images/25228F20-1E04-43E9-9D0C-E76A31EB2AFD.PNG";
import { ImageWithFallback } from "@/shared/ui/image-with-fallback";

const checks = [
  { icon: "🔍", label: "Проверка перед отправкой", desc: "Каждый товар проходит через систему Legit Check на Poizon" },
  { icon: "📜", label: "Сертификат подлинности", desc: "Прилагается официальный сертификат Poizon" },
  { icon: "📱", label: "QR-код верификации", desc: "Сканируете QR — видите статус проверки" },
  { icon: "🔒", label: "Фирменные пломбы", desc: "Упаковка с защитными пломбами и биркой" },
];

export function LegitCheck() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="legit-check" ref={ref} className="relative py-24 lg:py-32 overflow-hidden"
      style={{ background: "#080808" }}>
      <div className="absolute top-0 left-0 right-0 h-px"
        style={{ background: "linear-gradient(90deg, transparent, rgba(0,200,200,0.3), transparent)" }} />
      <div className="absolute inset-0 pointer-events-none"
        style={{ background: "radial-gradient(ellipse 50% 40% at 30% 50%, rgba(0,200,200,0.06) 0%, transparent 70%)" }} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-14 lg:gap-20 items-center">
          {/* Left content */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full mb-5"
              style={{
                background: "rgba(0,200,100,0.1)",
                border: "1px solid rgba(0,200,100,0.25)",
              }}>
              <span style={{ color: "#00C864", fontSize: "0.75rem", fontFamily: "'Inter', sans-serif", fontWeight: 600, letterSpacing: "0.08em" }}>
                ОРИГИНАЛЬНОСТЬ
              </span>
            </div>

            <h2 className="text-white mb-5"
              style={{
                fontFamily: "'Space Grotesk', sans-serif",
                fontWeight: 700,
                fontSize: "clamp(1.8rem, 3.5vw, 2.8rem)",
                lineHeight: "1.15",
                letterSpacing: "-0.02em",
              }}>
              Legit Check:{" "}
              <span style={{ color: "#00C864" }}>гарантия подлинности</span>{" "}
              каждого товара
            </h2>

            <p className="mb-8"
              style={{
                color: "rgba(255,255,255,0.6)",
                fontFamily: "'Inter', sans-serif",
                lineHeight: "1.7",
                fontSize: "1rem",
              }}>
              На Poizon действует система проверки подлинности товара — Legit Check. Товар проходит проверку и приходит с сертификатом подлинности, QR-кодом и фирменными пломбами.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {checks.map((c, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.2 + i * 0.1 }}
                  className="flex items-start gap-3 p-4 rounded-xl"
                  style={{
                    background: "rgba(255,255,255,0.03)",
                    border: "1px solid rgba(0,200,100,0.15)",
                  }}
                >
                  <span className="text-xl flex-shrink-0">{c.icon}</span>
                  <div>
                    <div className="mb-1"
                      style={{
                        color: "#fff",
                        fontFamily: "'Inter', sans-serif",
                        fontWeight: 600,
                        fontSize: "0.85rem",
                      }}>
                      {c.label}
                    </div>
                    <div style={{
                      color: "rgba(255,255,255,0.5)",
                      fontFamily: "'Inter', sans-serif",
                      fontSize: "0.8rem",
                      lineHeight: "1.5",
                    }}>
                      {c.desc}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right: Visual */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="relative rounded-2xl overflow-hidden"
              style={{
                border: "1px solid rgba(0,200,100,0.2)",
                boxShadow: "0 0 60px rgba(0,200,100,0.08)",
                minHeight: "320px",
              }}>
              <ImageWithFallback 
                src={qrImg} 
                alt="QR Code Authentication" 
                className="w-full h-80 lg:h-96 object-cover" 
              />
              <div className="absolute inset-0"
                style={{
                  background: "linear-gradient(135deg, rgba(0,200,100,0.1) 0%, transparent 50%, rgba(0,0,0,0.7) 100%)",
                }} />

              {/* Scan overlay animation */}
              <motion.div
                className="absolute left-0 right-0 h-0.5"
                style={{ background: "linear-gradient(90deg, transparent, #00C864, transparent)" }}
                animate={{ top: ["20%", "80%", "20%"] }}
                transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
              />

              {/* Verified badge */}
              <div className="absolute bottom-4 left-4 right-4 flex items-center gap-3 px-4 py-3 rounded-xl"
                style={{
                  background: "rgba(0,0,0,0.85)",
                  backdropFilter: "blur(16px)",
                  border: "1px solid rgba(0,200,100,0.3)",
                }}>
                <div className="flex items-center justify-center w-10 h-10 rounded-full flex-shrink-0"
                  style={{
                    background: "rgba(0,200,100,0.2)",
                    border: "1px solid rgba(0,200,100,0.4)",
                  }}>
                  <span style={{ color: "#00C864", fontSize: "1.2rem" }}>✓</span>
                </div>
                <div>
                  <div style={{ color: "#00C864", fontFamily: "'Space Grotesk', sans-serif", fontWeight: 700, fontSize: "0.9rem" }}>
                    Проверено — Оригинал
                  </div>
                  <div style={{ color: "rgba(255,255,255,0.5)", fontFamily: "'Inter', sans-serif", fontSize: "0.75rem" }}>
                    Poizon Legit Check · Сертификат подтверждён
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
