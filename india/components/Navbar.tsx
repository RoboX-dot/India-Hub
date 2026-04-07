"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Sun, Moon, LogOut, User } from "lucide-react";

export default function Navbar() {
  const [theme, setTheme] = useState("light");
  const [isScrolled, setIsScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    // Check initial user preference or stored theme
    const stored = localStorage.getItem("theme");
    if (stored === "dark") {
      setTheme("dark");
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }

    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleTheme = () => {
    if (theme === "light") {
      setTheme("dark");
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      setTheme("light");
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  };

  const isDashboard = pathname?.startsWith("/dashboard");

  return (
    <nav
      style={{
        position: "fixed",
        top: 0,
        width: "100%",
        zIndex: 100,
        background: isScrolled ? "var(--glass-bg)" : "transparent",
        backdropFilter: isScrolled ? "blur(12px)" : "none",
        WebkitBackdropFilter: isScrolled ? "blur(12px)" : "none",
        borderBottom: isScrolled ? "1px solid var(--glass-border)" : "none",
        transition: "all 0.3s ease",
        padding: "15px 40px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
      }}
    >
      <Link href="/" style={{ fontSize: "1.5rem", fontWeight: "bold", color: "var(--text-primary)" }}>
        India Hub 🇮🇳
      </Link>

      <div style={{ display: "flex", gap: "20px", alignItems: "center" }}>
        <button
          onClick={toggleTheme}
          style={{
            background: "var(--glass-bg)",
            border: "1px solid var(--glass-border)",
            borderRadius: "50%",
            width: "40px",
            height: "40px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "var(--text-primary)",
            cursor: "pointer",
            transition: "all 0.2s"
          }}
        >
          {theme === "light" ? <Moon size={20} /> : <Sun size={20} />}
        </button>

        {isDashboard ? (
          <>
            <Link href="/dashboard/profile" style={{ display: "flex", alignItems: "center", gap: "8px", color: "var(--text-primary)", fontWeight: "500", padding: "8px 12px", borderRadius: "12px", transition: "background 0.2s" }} onMouseOver={e => e.currentTarget.style.background = 'var(--glass-bg)'} onMouseOut={e => e.currentTarget.style.background = 'transparent'}>
              <User size={18} /> Profile
            </Link>
            <Link href="/">
              <button
                style={{
                  background: "var(--text-primary)",
                  color: "var(--bg-color)",
                  padding: "10px 20px",
                  borderRadius: "20px",
                  fontWeight: "600",
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                  border: "none",
                  cursor: "pointer",
                  transition: "transform 0.2s"
                }}
                onMouseOver={e => e.currentTarget.style.transform = 'scale(1.05)'} onMouseOut={e => e.currentTarget.style.transform = 'scale(1)'}
              >
                <LogOut size={18} /> Logout
              </button>
            </Link>
          </>
        ) : (
          <>
            <Link href="/login" style={{ color: "var(--text-primary)", fontWeight: "500", display: 'flex', alignItems: 'center' }}>
              Login
            </Link>
            <Link href="/register">
              <button
                style={{
                  background: "var(--saffron)",
                  color: "#fff",
                  padding: "10px 20px",
                  borderRadius: "20px",
                  fontWeight: "600",
                  border: "none",
                  cursor: "pointer",
                  transition: "transform 0.2s"
                }}
                onMouseOver={e => e.currentTarget.style.transform = 'scale(1.05)'} onMouseOut={e => e.currentTarget.style.transform = 'scale(1)'}
              >
                Register
              </button>
            </Link>
          </>
        )}
      </div>
    </nav>
  );
}
