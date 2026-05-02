import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { navigationLinks, siteConfig } from "@/shared/config/site";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-500"
      style={{
        background: scrolled
          ? "rgba(8,8,8,0.85)"
          : "transparent",
        backdropFilter: scrolled ? "blur(20px)" : "none",
        borderBottom: scrolled ? "1px solid rgba(0,200,200,0.12)" : "none",
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <a href="#" className="flex items-center gap-3 group">
            <img
              src={siteConfig.logoImage}
              alt={siteConfig.brandName}
              className="w-10 h-10 rounded-full object-cover"
              style={{ border: "1.5px solid rgba(0,200,200,0.4)" }}
            />
            <span
              className="text-white hidden sm:block"
              style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 700, fontSize: "1.1rem", letterSpacing: "0.02em" }}
            >
              STEFFAN <span style={{ color: "#00C8C8" }}>SHOP</span>
            </span>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-6">
            {navigationLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm transition-colors duration-200 hover:text-white"
                style={{
                  fontFamily: "'Inter', sans-serif",
                  color: "rgba(255,255,255,0.6)",
                  fontWeight: 400,
                  letterSpacing: "0.01em",
                }}
                onClick={(e) => {
                  e.preventDefault();
                  document.querySelector(link.href)?.scrollIntoView({ behavior: "smooth" });
                }}
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* CTA Button */}
          <div className="hidden lg:flex items-center gap-3">
            <a
              href={siteConfig.telegramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl transition-all duration-300"
              style={{
                background: "linear-gradient(135deg, #00C8C8, #007878)",
                color: "#fff",
                fontFamily: "'Inter', sans-serif",
                fontWeight: 600,
                fontSize: "0.9rem",
                boxShadow: "0 0 20px rgba(0,200,200,0.35)",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.boxShadow = "0 0 30px rgba(0,200,200,0.6)";
                (e.currentTarget as HTMLElement).style.transform = "translateY(-1px)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.boxShadow = "0 0 20px rgba(0,200,200,0.35)";
                (e.currentTarget as HTMLElement).style.transform = "translateY(0)";
              }}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.562 8.248l-2.018 9.51c-.148.666-.543.828-1.099.515l-3.038-2.238-1.466 1.41c-.162.162-.298.298-.611.298l.218-3.084 5.62-5.078c.244-.218-.054-.338-.38-.12L6.46 14.388l-2.99-.935c-.65-.203-.663-.65.136-.962l11.682-4.502c.542-.196 1.016.12.838.96l-.564-.701z"/>
              </svg>
              Оформить заказ
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            className="lg:hidden p-2 rounded-lg"
            style={{ color: "#00C8C8" }}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div
          className="lg:hidden px-4 pb-6 pt-2"
          style={{
            background: "rgba(8,8,8,0.96)",
            backdropFilter: "blur(20px)",
            borderTop: "1px solid rgba(0,200,200,0.1)",
          }}
        >
          <nav className="flex flex-col gap-4">
            {navigationLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="py-2 text-sm transition-colors"
                style={{
                  fontFamily: "'Inter', sans-serif",
                  color: "rgba(255,255,255,0.7)",
                  borderBottom: "1px solid rgba(255,255,255,0.06)",
                }}
                onClick={(e) => {
                  e.preventDefault();
                  setMenuOpen(false);
                  document.querySelector(link.href)?.scrollIntoView({ behavior: "smooth" });
                }}
              >
                {link.label}
              </a>
            ))}
            <a
              href={siteConfig.telegramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 py-3 px-4 rounded-xl mt-2"
              style={{
                background: "linear-gradient(135deg, #00C8C8, #007878)",
                color: "#fff",
                fontFamily: "'Inter', sans-serif",
                fontWeight: 600,
              }}
            >
              Оформить заказ
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
