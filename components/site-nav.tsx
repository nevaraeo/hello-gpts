"use client";

import Link from "next/link";
import { useState } from "react";
import { Icon } from "@/components/icons";
import { Logo } from "@/components/logo";

const links = [
  { href: "/tools", label: "AI 工具" },
  { href: "/solutions", label: "解决方案" },
  { href: "/pricing", label: "价格" },
  { href: "/blog", label: "资源中心" },
  { href: "/about", label: "关于我们" },
  { href: "/download", label: "下载" },
];

export function SiteNav() {
  const [open, setOpen] = useState(false);

  return (
    <header
      style={{
        position: "sticky",
        top: 0,
        zIndex: 50,
        borderBottom: "1px solid var(--border)",
        background: "rgba(6,6,15,0.72)",
        backdropFilter: "blur(18px)",
        WebkitBackdropFilter: "blur(18px)",
      }}
    >
      <div
        className="container-x"
        style={{
          height: 68,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 24,
        }}
      >
        <Link
          href="/"
          style={{
            display: "flex",
            alignItems: "center",
            gap: 10,
            textDecoration: "none",
            color: "var(--text)",
          }}
        >
          <span style={{ color: "#fff", display: "grid", placeItems: "center" }}>
            <Logo size={34} />
          </span>
          <span style={{ fontWeight: 800, letterSpacing: "-0.02em" }}>
            HELLO <span className="text-gradient">GPT AI</span>
          </span>
        </Link>

        <nav className="nav-desktop" style={{ display: "flex", gap: 30 }}>
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              style={{
                color: "var(--text-muted)",
                textDecoration: "none",
                fontSize: 15,
              }}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="nav-desktop" style={{ display: "flex", gap: 12 }}>
          <Link href="/pricing" className="btn btn-ghost" style={{ padding: "10px 18px", fontSize: 14 }}>
            登录
          </Link>
          <Link href="/download" className="btn btn-primary" style={{ padding: "10px 20px", fontSize: 14 }}>
            <Icon name="download" size={15} /> 免费下载
          </Link>
        </div>

        <button
          aria-label="菜单"
          onClick={() => setOpen((v) => !v)}
          className="nav-mobile-btn btn btn-ghost"
          style={{ padding: 10, display: "none" }}
        >
          <Icon name={open ? "close" : "menu"} size={20} />
        </button>
      </div>

      {open && (
        <div
          className="container-x"
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 6,
            paddingBottom: 18,
          }}
        >
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              style={{
                color: "var(--text-muted)",
                textDecoration: "none",
                padding: "12px 4px",
                borderBottom: "1px solid var(--border)",
              }}
            >
              {l.label}
            </Link>
          ))}
          <Link
            href="/download"
            onClick={() => setOpen(false)}
            className="btn btn-primary"
            style={{ marginTop: 12 }}
          >
            <Icon name="download" size={15} /> 免费下载
          </Link>
        </div>
      )}

      <style>{`
        @media (max-width: 860px) {
          .nav-desktop { display: none !important; }
          .nav-mobile-btn { display: inline-flex !important; }
        }
      `}</style>
    </header>
  );
}
