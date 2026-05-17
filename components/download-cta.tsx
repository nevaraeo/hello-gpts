"use client";

import { useEffect, useState } from "react";
import { Icon, type IconName } from "@/components/icons";

type OS = "windows" | "mac" | "linux" | "other";

const META: Record<
  Exclude<OS, "other">,
  { label: string; icon: IconName; size: string }
> = {
  windows: { label: "Windows 版", icon: "windows", size: "约 86 MB · Win 10/11 64 位" },
  mac: { label: "macOS 版", icon: "apple", size: "约 92 MB · macOS 12+ (Apple/Intel)" },
  linux: { label: "Linux 版", icon: "monitor", size: "约 88 MB · .AppImage / .deb" },
};

export function DownloadCTA() {
  const [os, setOs] = useState<OS>("other");

  useEffect(() => {
    const ua = navigator.userAgent.toLowerCase();
    if (ua.includes("win")) setOs("windows");
    else if (ua.includes("mac")) setOs("mac");
    else if (ua.includes("linux") || ua.includes("x11")) setOs("linux");
    else setOs("windows");
  }, []);

  const m = os === "other" ? META.windows : META[os];

  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 14 }}>
      <a href="#platforms" className="btn btn-primary" style={{ padding: "16px 32px", fontSize: 16 }}>
        <Icon name={m.icon} size={20} />
        免费下载 · {m.label}
      </a>
      <div style={{ color: "var(--text-dim)", fontSize: 13 }}>
        v3.6.0 · {m.size} · 免费试用
      </div>
      <a
        href="#platforms"
        style={{ color: "var(--text-muted)", fontSize: 14, textDecoration: "none" }}
      >
        下载其他平台版本 ↓
      </a>
    </div>
  );
}
