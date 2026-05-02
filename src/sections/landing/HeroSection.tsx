import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import { ChevronDown } from "lucide-react";
import { siteConfig } from "@/shared/config/site";

// Product card images
const imgSneakerDark = "https://images.unsplash.com/photo-1671019793759-077ea7536f10?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzbmVha2VyJTIwbHV4dXJ5JTIwc2hvZSUyMGRhcmslMjBiYWNrZ3JvdW5kJTIwZWRpdG9yaWFsfGVufDF8fHx8MTc3NzczMjc0MHww&ixlib=rb-4.1.0&q=80&w=800";
const imgYeezy = "https://images.unsplash.com/photo-1563302111-eab4b145e6c9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBZGlkYXMlMjBZZWV6eSUyMHNuZWFrZXIlMjBwcm9kdWN0JTIwYmxhY2slMjBiYWNrZ3JvdW5kfGVufDF8fHx8MTc3NzczMjczN3ww&ixlib=rb-4.1.0&q=80&w=800";
const imgHoodie = "https://images.unsplash.com/photo-1601790583681-d228c8100818?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdHJlZXR3ZWFyJTIwaG9vZGllJTIwc3VwcmVtZSUyMGRhcmslMjBhZXN0aGV0aWN8ZW58MXx8fHwxNzc3NzMyNzQwfDA&ixlib=rb-4.1.0&q=80&w=800";

// Stable particles array
const particles = [
  { w: 4, h: 4, left: 8,  top: 15, opacity: 0.35, dur: 3.2, delay: 0 },
  { w: 2, h: 2, left: 18, top: 60, opacity: 0.25, dur: 2.5, delay: 0.5 },
  { w: 5, h: 5, left: 32, top: 28, opacity: 0.4,  dur: 4,   delay: 1 },
  { w: 3, h: 3, left: 22, top: 80, opacity: 0.3,  dur: 3,   delay: 0.2 },
  { w: 2, h: 2, left: 42, top: 18, opacity: 0.2,  dur: 2.8, delay: 0.8 },
  { w: 4, h: 4, left: 14, top: 45, opacity: 0.35, dur: 3.5, delay: 1.2 },
  { w: 3, h: 3, left: 38, top: 72, opacity: 0.25, dur: 2.2, delay: 0.4 },
  { w: 2, h: 2, left: 28, top: 10, opacity: 0.25, dur: 2.6, delay: 1.5 },
];

const badges = [
  { icon: "🚀", text: "Доставка 8–20 дней" },
  { icon: "✅", text: "Проверка оригинальности" },
  { icon: "📦", text: "Poizon, 1688, Taobao, 95" },
  { icon: "💬", text: "Поддержка в Telegram" },
];

type ProductCard = {
  img: string;
  label: string;
  sub: string;
  width: number;
  height: number;
  top: string;
  right: string;
  rotate: number;
  delay: number;
  floatDur: number;
  floatY: number;
  parallaxRate: number;
};

const productCards: ProductCard[] = [
  {
    img: imgSneakerDark,
    label: "Кроссовки",
    sub: "Sneakers",
    width: 210,
    height: 265,
    top: "5%",
    right: "2%",
    rotate: -6,
    delay: 0.55,
    floatDur: 3.6,
    floatY: 12,
    parallaxRate: 0.08,
  },
  {
    img: imgYeezy,
    label: "🔥 Хит",
    sub: "Poizon",
    width: 248,
    height: 308,
    top: "29%",
    right: "16%",
    rotate: 5,
    delay: 0.72,
    floatDur: 4.4,
    floatY: 16,
    parallaxRate: 0.13,
  },
  {
    img: imgHoodie,
    label: "Одежда",
    sub: "Streetwear",
    width: 200,
    height: 255,
    top: "59%",
    right: "1%",
    rotate: -4,
    delay: 0.9,
    floatDur: 3.9,
    floatY: 10,
    parallaxRate: 0.06,
  },
];

export function HeroSection() {
  const [scrollY, setScrollY] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const opacity = Math.max(0, 1 - scrollY / 500);

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen overflow-hidden flex items-center"
      style={{ background: "#080808" }}
    >
      {/* Background grid lines */}
      <div
        className="absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage: `
            linear-gradient(rgba(0,200,200,0.4) 1px, transparent 1px),
            linear-gradient(90deg, rgba(0,200,200,0.4) 1px, transparent 1px)
          `,
          backgroundSize: "60px 60px",
        }}
      />

      {/* Radial glow — left/center area only */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: `
            radial-gradient(ellipse 60% 70% at 20% 50%, rgba(0,200,200,0.09) 0%, transparent 65%),
            radial-gradient(ellipse 40% 40% at 10% 85%, rgba(0,100,200,0.07) 0%, transparent 55%)
          `,
        }}
      />

      {/* Soft teal glow behind right-side cards */}
      <div
        className="absolute pointer-events-none hidden lg:block"
        style={{
          right: "5%",
          top: "10%",
          width: "480px",
          height: "80%",
          background:
            "radial-gradient(ellipse 70% 80% at 60% 50%, rgba(0,200,200,0.07) 0%, transparent 70%)",
          filter: "blur(40px)",
        }}
      />

      {/* Floating particles — left half only */}
      {particles.map((p, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full"
          style={{
            width: p.w + "px",
            height: p.h + "px",
            background: "#00C8C8",
            left: p.left + "%",
            top: p.top + "%",
            opacity: p.opacity,
          }}
          animate={{ y: [0, -18, 0], opacity: [0.15, 0.7, 0.15] }}
          transition={{ duration: p.dur, repeat: Infinity, delay: p.delay }}
        />
      ))}

      {/* ── PRODUCT CARDS ── */}
      {productCards.map((card, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, y: 40, rotate: card.rotate }}
          animate={{
            opacity: 1,
            y: -scrollY * card.parallaxRate,
            rotate: card.rotate,
          }}
          transition={{
            opacity: { duration: 0.9, delay: card.delay },
            y: { type: "spring", stiffness: 60, damping: 20, delay: card.delay },
          }}
          className="absolute hidden lg:block"
          style={{
            top: card.top,
            right: card.right,
            width: card.width + "px",
            zIndex: 4,
          }}
        >
          {/* Floating animation wrapper */}
          <motion.div
            animate={{ y: [0, -card.floatY, 0] }}
            transition={{
              duration: card.floatDur,
              repeat: Infinity,
              ease: "easeInOut",
              delay: card.delay,
            }}
          >
            {/* Card */}
            <div
              className="relative overflow-hidden"
              style={{
                width: card.width + "px",
                height: card.height + "px",
                borderRadius: "18px",
                border: "1px solid rgba(0,200,200,0.22)",
                boxShadow:
                  "0 30px 80px rgba(0,0,0,0.7), 0 0 40px rgba(0,200,200,0.12), inset 0 1px 0 rgba(255,255,255,0.08)",
              }}
            >
              {/* Product image */}
              <img
                src={card.img}
                alt={card.label}
                className="w-full h-full object-cover"
                style={{ display: "block" }}
              />

              {/* Subtle dark gradient overlay at top (for badge readability) */}
              <div
                className="absolute top-0 left-0 right-0"
                style={{
                  height: "45%",
                  background:
                    "linear-gradient(to bottom, rgba(0,0,0,0.55) 0%, transparent 100%)",
                  pointerEvents: "none",
                }}
              />

              {/* Subtle dark gradient at bottom */}
              <div
                className="absolute bottom-0 left-0 right-0"
                style={{
                  height: "35%",
                  background:
                    "linear-gradient(to top, rgba(0,0,0,0.65) 0%, transparent 100%)",
                  pointerEvents: "none",
                }}
              />

              {/* Category badge */}
              <div
                className="absolute top-3 left-3 flex items-center gap-1.5 px-2.5 py-1 rounded-full"
                style={{
                  background: "rgba(0,0,0,0.55)",
                  backdropFilter: "blur(8px)",
                  border: "1px solid rgba(0,200,200,0.3)",
                }}
              >
                <span
                  style={{
                    color: "#00C8C8",
                    fontFamily: "'Inter', sans-serif",
                    fontWeight: 600,
                    fontSize: "0.68rem",
                    letterSpacing: "0.04em",
                  }}
                >
                  {card.label}
                </span>
              </div>

              {/* Bottom label */}
              <div
                className="absolute bottom-3 left-3 right-3 flex items-center justify-between"
              >
                <span
                  style={{
                    color: "rgba(255,255,255,0.65)",
                    fontFamily: "'Space Grotesk', sans-serif",
                    fontWeight: 600,
                    fontSize: "0.75rem",
                    letterSpacing: "0.05em",
                  }}
                >
                  {card.sub}
                </span>
                {/* Teal dot indicator */}
                <span
                  className="rounded-full"
                  style={{
                    width: "6px",
                    height: "6px",
                    background: "#00C8C8",
                    boxShadow: "0 0 8px rgba(0,200,200,0.8)",
                    flexShrink: 0,
                  }}
                />
              </div>

              {/* Glass sheen */}
              <div
                className="absolute inset-0 pointer-events-none"
                style={{
                  background:
                    "linear-gradient(135deg, rgba(255,255,255,0.06) 0%, transparent 50%)",
                  borderRadius: "18px",
                }}
              />
            </div>
          </motion.div>
        </motion.div>
      ))}

      {/* Main content */}
      <div
        className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16"
        style={{ opacity }}
      >
        <div className="max-w-2xl">
          {/* Tag */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6"
            style={{
              background: "rgba(0,200,200,0.1)",
              border: "1px solid rgba(0,200,200,0.3)",
            }}
          >
            <span
              style={{
                color: "#00C8C8",
                fontSize: "0.8rem",
                fontFamily: "'Inter', sans-serif",
                fontWeight: 600,
                letterSpacing: "0.08em",
              }}
            >
              POIZON · 1688 · TAOBAO · 95
            </span>
          </motion.div>

          {/* Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-white mb-6"
            style={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontWeight: 700,
              fontSize: "clamp(2.4rem, 6vw, 4.2rem)",
              lineHeight: "1.1",
              letterSpacing: "-0.02em",
            }}
          >
            Товары с{" "}
            <span
              style={{
                background: "linear-gradient(90deg, #00C8C8, #00FFFF)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              Poizon
            </span>{" "}
            и Китая — с доставкой в Россию
          </motion.h1>

          {/* Subheading */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.35 }}
            className="mb-8"
            style={{
              color: "rgba(255,255,255,0.6)",
              fontFamily: "'Inter', sans-serif",
              fontWeight: 400,
              fontSize: "clamp(1rem, 2vw, 1.2rem)",
              lineHeight: "1.65",
              maxWidth: "520px",
            }}
          >
            Поможем выбрать товар, рассчитаем стоимость, выкупим заказ и организуем доставку до вас.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.5 }}
            className="flex flex-col sm:flex-row flex-wrap gap-3 mb-10"
          >
            <a
              href={siteConfig.telegramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl transition-all duration-300 flex-1"
              style={{
                background: "linear-gradient(135deg, #00C8C8, #007A7A)",
                color: "#fff",
                fontFamily: "'Inter', sans-serif",
                fontWeight: 600,
                fontSize: "0.95rem",
                boxShadow: "0 0 30px rgba(0,200,200,0.4), 0 4px 20px rgba(0,0,0,0.4)",
                textAlign: "center",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.transform = "translateY(-2px)";
                (e.currentTarget as HTMLElement).style.boxShadow =
                  "0 0 40px rgba(0,200,200,0.7), 0 8px 30px rgba(0,0,0,0.4)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.transform = "translateY(0)";
                (e.currentTarget as HTMLElement).style.boxShadow =
                  "0 0 30px rgba(0,200,200,0.4), 0 4px 20px rgba(0,0,0,0.4)";
              }}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.562 8.248l-2.018 9.51c-.148.666-.543.828-1.099.515l-3.038-2.238-1.466 1.41c-.162.162-.298.298-.611.298l.218-3.084 5.62-5.078c.244-.218-.054-.338-.38-.12L6.46 14.388l-2.99-.935c-.65-.203-.663-.65.136-.962l11.682-4.502c.542-.196 1.016.12.838.96l-.564-.701z" />
              </svg>
              Оформить заказ
            </a>

            <a
              href={siteConfig.botUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl transition-all duration-300 flex-1"
              style={{
                background: "rgba(0,200,200,0.08)",
                border: "1px solid rgba(0,200,200,0.3)",
                color: "#00C8C8",
                fontFamily: "'Inter', sans-serif",
                fontWeight: 600,
                fontSize: "0.95rem",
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
              className="flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl transition-all duration-300 flex-1"
              style={{
                background: "rgba(255,255,255,0.04)",
                border: "1px solid rgba(255,255,255,0.1)",
                color: "rgba(255,255,255,0.7)",
                fontFamily: "'Inter', sans-serif",
                fontWeight: 500,
                fontSize: "0.95rem",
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
              ⭐ Посмотреть отзывы
            </a>
          </motion.div>

          {/* Badges */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.65 }}
            className="grid grid-cols-2 sm:grid-cols-4 gap-3"
          >
            {badges.map((b, i) => (
              <div
                key={i}
                className="flex items-center gap-2 px-3 py-2.5 rounded-xl"
                style={{
                  background: "rgba(255,255,255,0.04)",
                  border: "1px solid rgba(255,255,255,0.08)",
                }}
              >
                <span className="text-base">{b.icon}</span>
                <span
                  style={{
                    color: "rgba(255,255,255,0.7)",
                    fontFamily: "'Inter', sans-serif",
                    fontSize: "0.78rem",
                    fontWeight: 500,
                    lineHeight: "1.3",
                  }}
                >
                  {b.text}
                </span>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2"
        style={{ transform: "translateX(-50%)", opacity, zIndex: 10 }}
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <ChevronDown size={24} style={{ color: "rgba(0,200,200,0.6)" }} />
      </motion.div>

      {/* Bottom fade */}
      <div
        className="absolute bottom-0 left-0 right-0 h-32 pointer-events-none"
        style={{
          background: "linear-gradient(to top, #080808, transparent)",
        }}
      />
    </section>
  );
}
