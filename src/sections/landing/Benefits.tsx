import { motion } from "motion/react";
import { useInView } from "motion/react";
import { useRef } from "react";
import { ShoppingCart, HelpCircle, ShieldCheck, Truck, MessageCircle } from "lucide-react";
import { siteConfig } from "@/shared/config/site";

const benefits = [
  {
    icon: <ShoppingCart size={26} />,
    title: "Выкуп товара",
    desc: "Оплатим заказ на китайской площадке за вас. Никаких китайских карт и счётов.",
    glow: "rgba(0,200,200,0.3)",
  },
  {
    icon: <HelpCircle size={26} />,
    title: "Помощь с выбором",
    desc: "Подскажем по размеру, цвету, модели и актуальной цене. Найдём нужный товар.",
    glow: "rgba(0,150,255,0.3)",
  },
  {
    icon: <ShieldCheck size={26} />,
    title: "Проверка оригинальности",
    desc: "Товары с Poizon проходят проверку подлинности и приходят с сертификатом, QR-кодом и фирменными пломбами.",
    glow: "rgba(0,200,100,0.3)",
  },
  {
    icon: <Truck size={26} />,
    title: "Логистика Китай → Россия",
    desc: "Организуем доставку от продавца на китайской площадке до вашей двери в России.",
    glow: "rgba(200,100,0,0.3)",
  },
  {
    icon: <MessageCircle size={26} />,
    title: "Поддержка в Telegram",
    desc: "Сопровождаем заказ на всех этапах и отвечаем на все вопросы в Telegram.",
    glow: "rgba(0,200,200,0.3)",
  },
];

export function Benefits() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section ref={ref} className="relative py-24 lg:py-32" style={{ background: "#080808" }}>
      {/* Divider line */}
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
              ЧЕМ ПОМОГАЕМ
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
            Всё, что нужно для заказа из Китая —{" "}
            <span style={{ color: "#00C8C8" }}>под ключ</span>
          </h2>
          <p style={{ color: "rgba(255,255,255,0.5)", fontFamily: "'Inter', sans-serif", fontSize: "1rem", maxWidth: "520px", margin: "0 auto" }}>
            Берём на себя весь процесс: от поиска товара до доставки до вашей двери.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {benefits.map((b, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="group relative p-6 rounded-2xl cursor-default transition-all duration-300"
              style={{
                background: "rgba(255,255,255,0.03)",
                border: "1px solid rgba(255,255,255,0.07)",
              }}
              onMouseEnter={(e) => {
                const el = e.currentTarget as HTMLElement;
                el.style.background = "rgba(0,200,200,0.05)";
                el.style.border = "1px solid rgba(0,200,200,0.2)";
                el.style.transform = "translateY(-4px)";
                el.style.boxShadow = `0 20px 60px ${b.glow}`;
              }}
              onMouseLeave={(e) => {
                const el = e.currentTarget as HTMLElement;
                el.style.background = "rgba(255,255,255,0.03)";
                el.style.border = "1px solid rgba(255,255,255,0.07)";
                el.style.transform = "translateY(0)";
                el.style.boxShadow = "none";
              }}
            >
              {/* Icon */}
              <div className="flex items-center justify-center w-12 h-12 rounded-xl mb-4"
                style={{
                  background: "rgba(0,200,200,0.1)",
                  border: "1px solid rgba(0,200,200,0.2)",
                  color: "#00C8C8",
                }}>
                {b.icon}
              </div>
              <h3 className="text-white mb-2"
                style={{
                  fontFamily: "'Space Grotesk', sans-serif",
                  fontWeight: 700,
                  fontSize: "1.05rem",
                }}>
                {b.title}
              </h3>
              <p style={{
                color: "rgba(255,255,255,0.55)",
                fontFamily: "'Inter', sans-serif",
                fontSize: "0.9rem",
                lineHeight: "1.65",
              }}>
                {b.desc}
              </p>
            </motion.div>
          ))}

          {/* Wide promo card */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="sm:col-span-2 lg:col-span-3 p-6 rounded-2xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5"
            style={{
              background: "linear-gradient(135deg, rgba(0,200,200,0.08) 0%, rgba(0,100,150,0.06) 100%)",
              border: "1px solid rgba(0,200,200,0.2)",
            }}
          >
            <div>
              <div className="text-white mb-1"
                style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 700, fontSize: "1.1rem" }}>
                Работаем с Poizon, 1688, Taobao, 95 и другими площадками
              </div>
              <div style={{ color: "rgba(255,255,255,0.55)", fontFamily: "'Inter', sans-serif", fontSize: "0.9rem" }}>
                Поможем заказать с любого китайского маркетплейса — даже если у вас нет аккаунта.
              </div>
            </div>
            <a
              href={siteConfig.telegramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-shrink-0 flex items-center gap-2 px-5 py-2.5 rounded-xl transition-all duration-300"
              style={{
                background: "linear-gradient(135deg, #00C8C8, #007878)",
                color: "#fff",
                fontFamily: "'Inter', sans-serif",
                fontWeight: 600,
                fontSize: "0.9rem",
                boxShadow: "0 0 20px rgba(0,200,200,0.35)",
                whiteSpace: "nowrap",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.boxShadow = "0 0 35px rgba(0,200,200,0.6)";
                (e.currentTarget as HTMLElement).style.transform = "translateY(-1px)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.boxShadow = "0 0 20px rgba(0,200,200,0.35)";
                (e.currentTarget as HTMLElement).style.transform = "translateY(0)";
              }}
            >
              Написать менеджеру
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
