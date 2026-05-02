import { motion } from "motion/react";
import { useInView } from "motion/react";
import { useRef } from "react";
import { siteConfig } from "@/shared/config/site";

const botQuestions = [
  "Как оформить заказ?",
  "Как узнать актуальный курс?",
  "Как зарегистрироваться на Poizon?",
  "Как выбрать товар на Poizon?",
  "Как проходит проверка оригинальности?",
];

export function BotCalculator() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section ref={ref} className="relative py-24 lg:py-32 overflow-hidden"
      style={{ background: "#080808" }}>
      <div className="absolute top-0 left-0 right-0 h-px"
        style={{ background: "linear-gradient(90deg, transparent, rgba(0,200,200,0.3), transparent)" }} />
      <div className="absolute inset-0 pointer-events-none"
        style={{ background: "radial-gradient(ellipse 60% 50% at 50% 50%, rgba(0,200,200,0.05) 0%, transparent 70%)" }} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-14 lg:gap-20 items-center">
          {/* Left: Text */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full mb-5"
              style={{
                background: "rgba(0,200,200,0.1)",
                border: "1px solid rgba(0,200,200,0.25)",
              }}>
              <span style={{ color: "#00C8C8", fontSize: "0.75rem", fontFamily: "'Inter', sans-serif", fontWeight: 600, letterSpacing: "0.08em" }}>
                БОТ-КАЛЬКУЛЯТОР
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
              Узнайте стоимость{" "}
              <span style={{ color: "#00C8C8" }}>за 30 секунд</span>{" "}
              в Telegram-боте
            </h2>

            <p className="mb-8"
              style={{
                color: "rgba(255,255,255,0.6)",
                fontFamily: "'Inter', sans-serif",
                lineHeight: "1.7",
                fontSize: "1rem",
              }}>
              Хотите заранее узнать примерную стоимость? Используйте Telegram-бота: он поможет посчитать цену и быстро найти ответы на частые вопросы.
            </p>

            <a
              href={siteConfig.botUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl transition-all duration-300"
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
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.562 8.248l-2.018 9.51c-.148.666-.543.828-1.099.515l-3.038-2.238-1.466 1.41c-.162.162-.298.298-.611.298l.218-3.084 5.62-5.078c.244-.218-.054-.338-.38-.12L6.46 14.388l-2.99-.935c-.65-.203-.663-.65.136-.962l11.682-4.502c.542-.196 1.016.12.838.96l-.564-.701z"/>
              </svg>
              Открыть бот-калькулятор
            </a>
          </motion.div>

          {/* Right: Telegram bot mockup */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            {/* Phone frame */}
            <div className="max-w-xs mx-auto">
              <div className="relative p-4 rounded-3xl"
                style={{
                  background: "rgba(20,20,20,0.95)",
                  border: "1px solid rgba(0,200,200,0.2)",
                  boxShadow: "0 0 60px rgba(0,200,200,0.1), 0 30px 80px rgba(0,0,0,0.5)",
                }}>
                {/* Telegram header */}
                <div className="flex items-center gap-3 pb-4 mb-4"
                  style={{ borderBottom: "1px solid rgba(255,255,255,0.07)" }}>
                  <div className="w-10 h-10 rounded-full flex items-center justify-center"
                    style={{ background: "linear-gradient(135deg, #00C8C8, #007878)" }}>
                    <span className="text-white text-sm font-bold">S</span>
                  </div>
                  <div>
                    <div style={{ color: "#fff", fontFamily: "'Inter', sans-serif", fontWeight: 600, fontSize: "0.9rem" }}>
                      Steffan Shop Bot
                    </div>
                    <div style={{ color: "#00C8C8", fontFamily: "'Inter', sans-serif", fontSize: "0.72rem" }}>
                      online
                    </div>
                  </div>
                </div>

                {/* Bot welcome message */}
                <div className="mb-3">
                  <div className="inline-block px-3 py-2 rounded-2xl rounded-tl-none max-w-[85%]"
                    style={{
                      background: "rgba(0,200,200,0.1)",
                      border: "1px solid rgba(0,200,200,0.15)",
                    }}>
                    <p style={{ color: "rgba(255,255,255,0.85)", fontFamily: "'Inter', sans-serif", fontSize: "0.82rem", lineHeight: "1.5" }}>
                      👋 Привет! Я помогу рассчитать стоимость заказа из Китая. Выберите вопрос:
                    </p>
                  </div>
                </div>

                {/* Buttons */}
                <div className="flex flex-col gap-2">
                  {botQuestions.map((q, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: 20 }}
                      animate={inView ? { opacity: 1, x: 0 } : {}}
                      transition={{ duration: 0.4, delay: 0.4 + i * 0.08 }}
                      className="px-3 py-2.5 rounded-xl cursor-pointer transition-all duration-200"
                      style={{
                        background: "rgba(0,200,200,0.06)",
                        border: "1px solid rgba(0,200,200,0.15)",
                        color: "rgba(255,255,255,0.75)",
                        fontFamily: "'Inter', sans-serif",
                        fontSize: "0.78rem",
                        fontWeight: 500,
                      }}
                      onMouseEnter={(e) => {
                        const el = e.currentTarget as HTMLElement;
                        el.style.background = "rgba(0,200,200,0.12)";
                        el.style.color = "#fff";
                      }}
                      onMouseLeave={(e) => {
                        const el = e.currentTarget as HTMLElement;
                        el.style.background = "rgba(0,200,200,0.06)";
                        el.style.color = "rgba(255,255,255,0.75)";
                      }}
                    >
                      {q}
                    </motion.div>
                  ))}
                </div>

                {/* Input field mockup */}
                <div className="mt-4 flex items-center gap-2 px-3 py-2 rounded-full"
                  style={{
                    background: "rgba(255,255,255,0.05)",
                    border: "1px solid rgba(255,255,255,0.1)",
                  }}>
                  <span style={{ color: "rgba(255,255,255,0.3)", fontFamily: "'Inter', sans-serif", fontSize: "0.8rem", flex: 1 }}>
                    Написать...
                  </span>
                  <div className="w-7 h-7 rounded-full flex items-center justify-center"
                    style={{ background: "rgba(0,200,200,0.3)" }}>
                    <span style={{ color: "#00C8C8", fontSize: "0.75rem" }}>↑</span>
                  </div>
                </div>
              </div>

              {/* Glow under phone */}
              <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 w-60 h-20 rounded-full blur-3xl"
                style={{ background: "rgba(0,200,200,0.15)" }} />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
