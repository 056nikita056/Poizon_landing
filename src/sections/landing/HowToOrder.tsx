import { motion } from "motion/react";
import { useInView } from "motion/react";
import { useRef } from "react";
import { Search, Send, Calculator, CreditCard, Package } from "lucide-react";
import { siteConfig } from "@/shared/config/site";

const steps = [
  {
    number: "01",
    icon: <Search size={22} />,
    title: "Выберите товар",
    desc: "Найдите товар на Poizon, 1688, Taobao, 95 или другой площадке. Скопируйте ссылку или сделайте скриншот.",
  },
  {
    number: "02",
    icon: <Send size={22} />,
    title: "Отправьте ссылку менеджеру",
    desc: "Пришлите ссылку, размер, цвет и количество в Telegram. Мы ответим быстро.",
  },
  {
    number: "03",
    icon: <Calculator size={22} />,
    title: "Получите расчёт",
    desc: "Менеджер рассчитает итоговую стоимость с учётом товара, доставки и комиссии.",
  },
  {
    number: "04",
    icon: <CreditCard size={22} />,
    title: "Подтвердите заказ",
    desc: "После оплаты магазин выкупает ваш товар на площадке. Вы получаете подтверждение.",
  },
  {
    number: "05",
    icon: <Package size={22} />,
    title: "Дождитесь доставки",
    desc: "Средний срок доставки — 8–20 дней в зависимости от способа доставки и вашего города.",
  },
];

export function HowToOrder() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="how-to-order" ref={ref} className="relative py-24 lg:py-32"
      style={{ background: "linear-gradient(180deg, #080808 0%, #0a0f0f 50%, #080808 100%)" }}>
      <div className="absolute top-0 left-0 right-0 h-px"
        style={{ background: "linear-gradient(90deg, transparent, rgba(0,200,200,0.3), transparent)" }} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Left: heading */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7 }}
            className="lg:sticky lg:top-32"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full mb-5"
              style={{
                background: "rgba(0,200,200,0.1)",
                border: "1px solid rgba(0,200,200,0.25)",
              }}>
              <span style={{ color: "#00C8C8", fontSize: "0.75rem", fontFamily: "'Inter', sans-serif", fontWeight: 600, letterSpacing: "0.08em" }}>
                КАК ОФОРМИТЬ ЗАКАЗ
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
              Всего{" "}
              <span style={{ color: "#00C8C8" }}>5 простых шагов</span>{" "}
              до товара из Китая
            </h2>

            <p className="mb-8"
              style={{
                color: "rgba(255,255,255,0.55)",
                fontFamily: "'Inter', sans-serif",
                fontSize: "1rem",
                lineHeight: "1.7",
              }}>
              Вам не нужно разбираться в китайских приложениях, оплатах и логистике. Просто напишите нам — остальное возьмём на себя.
            </p>

            <a
              href={siteConfig.telegramUrl}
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
              Написать менеджеру
            </a>
          </motion.div>

          {/* Right: Timeline */}
          <div className="relative">
            {/* Vertical line */}
            <div className="absolute left-6 top-0 bottom-0 w-px"
              style={{ background: "linear-gradient(to bottom, rgba(0,200,200,0.5), rgba(0,200,200,0.1))" }} />

            <div className="flex flex-col gap-0">
              {steps.map((step, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: 30 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.6, delay: i * 0.12 }}
                  className="relative flex gap-6 pb-10"
                >
                  {/* Step dot */}
                  <div className="relative z-10 flex-shrink-0 flex items-center justify-center w-12 h-12 rounded-full"
                    style={{
                      background: "linear-gradient(135deg, #00C8C8, #007878)",
                      boxShadow: "0 0 20px rgba(0,200,200,0.5)",
                      color: "#fff",
                    }}>
                    {step.icon}
                  </div>

                  {/* Content */}
                  <div className="pt-2 pb-2 px-5 rounded-2xl flex-1"
                    style={{
                      background: "rgba(255,255,255,0.03)",
                      border: "1px solid rgba(255,255,255,0.07)",
                    }}>
                    <div className="flex items-center gap-3 mb-2">
                      <span style={{ color: "rgba(0,200,200,0.5)", fontFamily: "'Space Grotesk', sans-serif", fontWeight: 700, fontSize: "0.75rem" }}>
                        {step.number}
                      </span>
                      <h3 className="text-white"
                        style={{
                          fontFamily: "'Space Grotesk', sans-serif",
                          fontWeight: 600,
                          fontSize: "1rem",
                        }}>
                        {step.title}
                      </h3>
                    </div>
                    <p style={{
                      color: "rgba(255,255,255,0.55)",
                      fontFamily: "'Inter', sans-serif",
                      fontSize: "0.875rem",
                      lineHeight: "1.65",
                    }}>
                      {step.desc}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
