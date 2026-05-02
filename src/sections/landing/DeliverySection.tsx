import { motion } from "motion/react";
import { useInView } from "motion/react";
import { useRef } from "react";

const routeSteps = [
  { icon: "🏭", label: "Площадка", sublabel: "Poizon / 1688 / Taobao" },
  { icon: "🔍", label: "Проверка", sublabel: "Legit Check" },
  { icon: "📦", label: "Склад", sublabel: "Сборка и упаковка" },
  { icon: "✈️", label: "Граница", sublabel: "Таможня" },
  { icon: "🚚", label: "Россия", sublabel: "Доставка по РФ" },
  { icon: "🏠", label: "Клиент", sublabel: "Вы!" },
];

const conditions = [
  {
    icon: "⏱",
    title: "8–20 дней",
    desc: "Средний срок доставки в зависимости от способа и города",
  },
  {
    icon: "🇷🇺",
    title: "Работаем по России",
    desc: "Доставка до вашего города по всей России",
  },
  {
    icon: "🌍",
    title: "Логистика по Китаю",
    desc: "Также организуем доставку внутри Китая",
  },
  {
    icon: "💶",
    title: "Таможенный налог",
    desc: "Товары стоимостью выше 200 € могут облагаться налогом. Налог оплачивается отдельно.",
  },
];

export function DeliverySection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="delivery" ref={ref} className="relative py-24 lg:py-32"
      style={{ background: "linear-gradient(180deg, #080808 0%, #070b0b 50%, #080808 100%)" }}>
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
              ДОСТАВКА И УСЛОВИЯ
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
            Маршрут вашего заказа:{" "}
            <span style={{ color: "#00C8C8" }}>Китай → Россия</span>
          </h2>
        </motion.div>

        {/* Route visualization */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="relative mb-16"
        >
          <div className="p-6 lg:p-8 rounded-2xl"
            style={{
              background: "rgba(255,255,255,0.02)",
              border: "1px solid rgba(0,200,200,0.12)",
            }}>
            {/* Connection line */}
            

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
              {routeSteps.map((step, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={inView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ duration: 0.4, delay: 0.3 + i * 0.1 }}
                  className="relative z-10 flex flex-col items-center gap-2 text-center"
                >
                  <div className="flex items-center justify-center w-14 h-14 rounded-2xl text-2xl"
                    style={{
                      background: i === routeSteps.length - 1
                        ? "linear-gradient(135deg, #00C8C8, #007878)"
                        : "rgba(0,200,200,0.08)",
                      border: i === routeSteps.length - 1
                        ? "none"
                        : "1px solid rgba(0,200,200,0.2)",
                      boxShadow: i === routeSteps.length - 1
                        ? "0 0 25px rgba(0,200,200,0.4)"
                        : "none",
                    }}>
                    {step.icon}
                  </div>
                  <div style={{
                    color: "#fff",
                    fontFamily: "'Space Grotesk', sans-serif",
                    fontWeight: 600,
                    fontSize: "0.85rem",
                  }}>
                    {step.label}
                  </div>
                  <div style={{
                    color: "rgba(255,255,255,0.4)",
                    fontFamily: "'Inter', sans-serif",
                    fontSize: "0.72rem",
                    lineHeight: "1.4",
                  }}>
                    {step.sublabel}
                  </div>

                  {/* Arrow between steps (except last) */}
                  {i < routeSteps.length - 1 && (
                    <div className="hidden lg:block absolute -right-2 top-5"
                      style={{ color: "rgba(0,200,200,0.5)", fontSize: "1rem" }}>
                      →
                    </div>
                  )}
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Conditions grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {conditions.map((c, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.4 + i * 0.1 }}
              className="p-5 rounded-2xl"
              style={{
                background: "rgba(255,255,255,0.03)",
                border: "1px solid rgba(255,255,255,0.07)",
              }}
            >
              <div className="text-2xl mb-3">{c.icon}</div>
              <div className="mb-2"
                style={{
                  color: "#00C8C8",
                  fontFamily: "'Space Grotesk', sans-serif",
                  fontWeight: 700,
                  fontSize: "1rem",
                }}>
                {c.title}
              </div>
              <div style={{
                color: "rgba(255,255,255,0.55)",
                fontFamily: "'Inter', sans-serif",
                fontSize: "0.875rem",
                lineHeight: "1.6",
              }}>
                {c.desc}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
