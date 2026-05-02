import { useState, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { useInView } from "motion/react";
import { ChevronDown } from "lucide-react";
import { siteConfig } from "@/shared/config/site";

const faqs = [
  {
    q: "Можно ли заказать, если я не умею пользоваться Poizon?",
    a: "Да, можно просто написать менеджеру. Вам помогут найти товар и оформить заказ — не нужно разбираться в приложении самостоятельно.",
  },
  {
    q: "Почему цена зависит от размера и цвета?",
    a: "На Poizon стоимость часто меняется в зависимости от размера, цвета и наличия товара. Это особенность площадки — популярные размеры стоят дороже.",
  },
  {
    q: "Товар оригинальный?",
    a: "Товары с Poizon проходят проверку подлинности (Legit Check) и приходят с сертификатом, QR-кодом и пломбами. Каждый товар верифицируется перед отправкой.",
  },
  {
    q: "Сколько идёт доставка?",
    a: "Обычно 8–20 дней, в зависимости от способа доставки и вашего города. После выкупа вы получаете трек-номер для отслеживания.",
  },
  {
    q: "Можно ли заказать не только с Poizon?",
    a: "Да, магазин работает с Poizon, 1688, Taobao, 95 и другими китайскими площадками. Если нашли товар где-то ещё — просто пришлите ссылку.",
  },
  {
    q: "Что делать, если я хочу просто узнать цену?",
    a: "Можно написать менеджеру (@steffan_n) или воспользоваться ботом-калькулятором — он поможет рассчитать примерную стоимость без оформления заказа.",
  },
];

function FAQItem({ q, a, i }: { q: string; a: string; i: number }) {
  const [open, setOpen] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: i * 0.07 }}
      className="rounded-2xl overflow-hidden transition-all duration-300"
      style={{
        background: open ? "rgba(0,200,200,0.06)" : "rgba(255,255,255,0.03)",
        border: open ? "1px solid rgba(0,200,200,0.2)" : "1px solid rgba(255,255,255,0.07)",
      }}
    >
      <button
        className="w-full flex items-center justify-between gap-4 p-5 text-left"
        onClick={() => setOpen(!open)}
      >
        <span style={{
          color: open ? "#fff" : "rgba(255,255,255,0.8)",
          fontFamily: "'Inter', sans-serif",
          fontWeight: 600,
          fontSize: "0.95rem",
          lineHeight: "1.4",
        }}>
          {q}
        </span>
        <div
          className="flex-shrink-0 flex items-center justify-center w-8 h-8 rounded-full transition-all duration-300"
          style={{
            background: open ? "rgba(0,200,200,0.2)" : "rgba(255,255,255,0.06)",
            border: open ? "1px solid rgba(0,200,200,0.3)" : "1px solid rgba(255,255,255,0.08)",
            transform: open ? "rotate(180deg)" : "rotate(0deg)",
            color: open ? "#00C8C8" : "rgba(255,255,255,0.5)",
          }}
        >
          <ChevronDown size={16} />
        </div>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <div className="px-5 pb-5"
              style={{
                color: "rgba(255,255,255,0.6)",
                fontFamily: "'Inter', sans-serif",
                fontSize: "0.9rem",
                lineHeight: "1.7",
                borderTop: "1px solid rgba(0,200,200,0.1)",
                paddingTop: "12px",
              }}>
              {a}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export function FAQ() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="faq" ref={ref} className="relative py-24 lg:py-32"
      style={{ background: "#080808" }}>
      <div className="absolute top-0 left-0 right-0 h-px"
        style={{ background: "linear-gradient(90deg, transparent, rgba(0,200,200,0.3), transparent)" }} />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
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
              FAQ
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
            Частые вопросы
          </h2>
          <p style={{ color: "rgba(255,255,255,0.5)", fontFamily: "'Inter', sans-serif", fontSize: "1rem" }}>
            Если не нашли ответ — просто напишите менеджеру
          </p>
        </motion.div>

        <div className="flex flex-col gap-3">
          {inView && faqs.map((faq, i) => (
            <FAQItem key={i} q={faq.q} a={faq.a} i={i} />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="text-center mt-10"
        >
          <a
            href={siteConfig.telegramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl transition-all duration-300"
            style={{
              background: "rgba(0,200,200,0.08)",
              border: "1px solid rgba(0,200,200,0.25)",
              color: "#00C8C8",
              fontFamily: "'Inter', sans-serif",
              fontWeight: 600,
              fontSize: "0.9rem",
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLElement).style.background = "rgba(0,200,200,0.14)";
              (e.currentTarget as HTMLElement).style.transform = "translateY(-1px)";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLElement).style.background = "rgba(0,200,200,0.08)";
              (e.currentTarget as HTMLElement).style.transform = "translateY(0)";
            }}
          >
            Задать вопрос менеджеру
          </a>
        </motion.div>
      </div>
    </section>
  );
}
