import { motion } from "motion/react";
import { useInView } from "motion/react";
import { useRef } from "react";

const streetwearImg = "https://images.unsplash.com/photo-1590716265450-4fef968b761d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdHJlZXR3ZWFyJTIwZmFzaGlvbiUyMGx1eHVyeSUyMGRhcmslMjBhZXN0aGV0aWN8ZW58MXx8fHwxNzc3NzI5MTM4fDA&ixlib=rb-4.1.0&q=80&w=1080";

export function WhatIsPoizon() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="what-is-poizon" ref={ref} className="relative py-24 lg:py-32 overflow-hidden"
      style={{ background: "#080808" }}>
      <div className="absolute inset-0 pointer-events-none"
        style={{ background: "radial-gradient(ellipse 60% 40% at 80% 50%, rgba(0,200,200,0.07) 0%, transparent 70%)" }} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left: Image card */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative rounded-2xl overflow-hidden"
              style={{
                border: "1px solid rgba(0,200,200,0.2)",
                boxShadow: "0 0 60px rgba(0,200,200,0.1), inset 0 0 60px rgba(0,0,0,0.5)",
              }}>
              <img src={streetwearImg} alt="Poizon fashion" className="w-full h-72 lg:h-96 object-cover" />
              <div className="absolute inset-0"
                style={{ background: "linear-gradient(135deg, rgba(0,200,200,0.15) 0%, transparent 50%, rgba(0,0,0,0.6) 100%)" }} />

              {/* Floating Poizon card */}
              <div className="absolute top-4 left-4 px-4 py-3 rounded-xl"
                style={{
                  background: "rgba(0,0,0,0.8)",
                  backdropFilter: "blur(12px)",
                  border: "1px solid rgba(0,200,200,0.3)",
                }}>
                <div className="flex items-center gap-2.5">
                  <span className="text-xl text-[#ffffff]">得物</span>
                  <div>
                    <div style={{ color: "#00C8C8", fontFamily: "'Space Grotesk', sans-serif", fontWeight: 700, fontSize: "0.9rem" }}>Poizon</div>
                    <div style={{ color: "rgba(255,255,255,0.5)", fontFamily: "'Inter', sans-serif", fontSize: "0.7rem" }}>Chinese Fashion Marketplace</div>
                  </div>
                </div>
              </div>

              {/* Bottom badge */}
              <div className="absolute bottom-4 right-4 px-3 py-2 rounded-lg"
                style={{
                  background: "rgba(0,200,200,0.15)",
                  backdropFilter: "blur(12px)",
                  border: "1px solid rgba(0,200,200,0.3)",
                }}>
                <div style={{ color: "#00C8C8", fontFamily: "'Inter', sans-serif", fontSize: "0.75rem", fontWeight: 600 }}>
                  Nike · Adidas · Jordan · NB
                </div>
              </div>
            </div>

            {/* Arrow graphic */}
            
          </motion.div>

          {/* Right: Text */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full mb-5"
              style={{
                background: "rgba(0,200,200,0.1)",
                border: "1px solid rgba(0,200,200,0.25)",
              }}>
              <span style={{ color: "#00C8C8", fontSize: "0.75rem", fontFamily: "'Inter', sans-serif", fontWeight: 600, letterSpacing: "0.08em" }}>
                ЧТО ТАКОЕ POIZON?
              </span>
            </div>

            <h2 className="text-white mb-5"
              style={{
                fontFamily: "'Space Grotesk', sans-serif",
                fontWeight: 700,
                fontSize: "clamp(1.8rem, 3.5vw, 2.6rem)",
                lineHeight: "1.15",
                letterSpacing: "-0.02em",
              }}>
              Китайский маркетплейс с брендовыми{" "}
              <span style={{ color: "#00C8C8" }}>кроссовками и одеждой</span>
            </h2>

            <p className="mb-5"
              style={{
                color: "rgba(255,255,255,0.65)",
                fontFamily: "'Inter', sans-serif",
                lineHeight: "1.7",
                fontSize: "1.0rem",
              }}>
              Poizon — китайский fashion-маркетплейс с кроссовками, одеждой и аксессуарами. На площадке можно найти популярные бренды, редкие модели и товары, которых часто нет в России.
            </p>

            <div className="p-5 rounded-2xl mb-6"
              style={{
                background: "rgba(0,200,200,0.06)",
                border: "1px solid rgba(0,200,200,0.15)",
              }}>
              <div className="flex items-start gap-3">
                <span className="text-2xl mt-0.5">⚠️</span>
                <div>
                  <div className="mb-1" style={{ color: "#fff", fontFamily: "'Inter', sans-serif", fontWeight: 600, fontSize: "0.9rem" }}>
                    Но есть нюанс
                  </div>
                  <p style={{ color: "rgba(255,255,255,0.6)", fontFamily: "'Inter', sans-serif", fontSize: "0.9rem", lineHeight: "1.6" }}>
                    Poizon ориентирован на китайский рынок: оплата работает только китайскими картами, а доставка доступна только по Китаю.{" "}
                    <span style={{ color: "#00C8C8", fontWeight: 600 }}>Поэтому для заказа в Россию нужен посредник — Steffan Shop.</span>
                  </p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3">
              {[
                { label: "Площадок", value: "4+" },
                { label: "Доставка", value: "8–20д" },
                { label: "Брендов", value: "100+" },
              ].map((stat) => (
                <div key={stat.label} className="text-center p-3 rounded-xl"
                  style={{
                    background: "rgba(255,255,255,0.04)",
                    border: "1px solid rgba(255,255,255,0.08)",
                  }}>
                  <div style={{ color: "#00C8C8", fontFamily: "'Space Grotesk', sans-serif", fontWeight: 700, fontSize: "1.4rem" }}>
                    {stat.value}
                  </div>
                  <div style={{ color: "rgba(255,255,255,0.5)", fontFamily: "'Inter', sans-serif", fontSize: "0.75rem" }}>
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}