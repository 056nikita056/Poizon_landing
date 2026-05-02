import { motion } from "motion/react";
import { useInView } from "motion/react";
import { useRef } from "react";
import { Wifi, CreditCard } from "lucide-react";
import { siteConfig } from "@/shared/config/site";

export function AdditionalServices() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section ref={ref} className="relative py-16 lg:py-20"
      style={{ background: "linear-gradient(180deg, #080808 0%, #080808 100%)" }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="rounded-2xl flex flex-col sm:flex-row items-start sm:items-center gap-6 p-[32px] m-[0px]"
          style={{
            background: "rgba(255,255,255,0.02)",
            border: "1px solid rgba(255,255,255,0.07)",
          }}
        >
          <div className="flex gap-4 flex-shrink-0">
            <div className="flex items-center justify-center w-12 h-12 rounded-xl"
              style={{
                background: "rgba(0,200,200,0.08)",
                border: "1px solid rgba(0,200,200,0.15)",
                color: "#00C8C8",
              }}>
              <Wifi size={22} />
            </div>
            <div className="flex items-center justify-center w-12 h-12 rounded-xl"
              style={{
                background: "rgba(0,200,200,0.08)",
                border: "1px solid rgba(0,200,200,0.15)",
                color: "#00C8C8",
              }}>
              <CreditCard size={22} />
            </div>
          </div>

          <div className="flex-1">
            <h3 className="text-white mb-1"
              style={{
                fontFamily: "'Space Grotesk', sans-serif",
                fontWeight: 700,
                fontSize: "1.05rem",
              }}>
              Дополнительные услуги
            </h3>
            <p style={{
              color: "rgba(255,255,255,0.5)",
              fontFamily: "'Inter', sans-serif",
              fontSize: "0.9rem",
              lineHeight: "1.55",
            }}>
              Также можем помочь с быстрым VPN без ограничений и оплатой зарубежных подписок и приложений.
            </p>
          </div>

          <a
            href={siteConfig.telegramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-shrink-0 px-5 py-2.5 rounded-xl transition-all duration-300"
            style={{
              background: "rgba(0,200,200,0.08)",
              border: "1px solid rgba(0,200,200,0.2)",
              color: "#00C8C8",
              fontFamily: "'Inter', sans-serif",
              fontWeight: 600,
              fontSize: "0.875rem",
              whiteSpace: "nowrap",
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLElement).style.background = "rgba(0,200,200,0.14)";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLElement).style.background = "rgba(0,200,200,0.08)";
            }}
          >
            Узнать подробнее
          </a>
        </motion.div>
      </div>
    </section>
  );
}
