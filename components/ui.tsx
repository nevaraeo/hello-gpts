import Link from "next/link";
import Image from "next/image";
import type { ReactNode } from "react";
import { Icon, type IconName } from "@/components/icons";

/* ---------- Section wrapper ---------- */
export function Section({
  id,
  children,
  className = "",
  grid = false,
}: {
  id?: string;
  children: ReactNode;
  className?: string;
  grid?: boolean;
}) {
  return (
    <section id={id} className={`section ${grid ? "grid-bg" : ""} ${className}`}>
      <div className="container-x relative z-[1]">{children}</div>
    </section>
  );
}

/* ---------- Eyebrow / section heading ---------- */
export function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <span className="eyebrow">
      <span className="pill-dot" />
      {children}
    </span>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  center = true,
}: {
  eyebrow: string;
  title: ReactNode;
  subtitle?: ReactNode;
  center?: boolean;
}) {
  return (
    <div
      className={`reveal ${center ? "text-center mx-auto" : ""}`}
      style={{ maxWidth: center ? 760 : undefined, marginBottom: 56 }}
    >
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2 className="h-section" style={{ marginTop: 18 }}>
        {title}
      </h2>
      {subtitle && (
        <p
          className="lead"
          style={{ marginTop: 18, marginInline: center ? "auto" : 0 }}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}

/* ---------- Glass card ---------- */
export function GlassCard({
  children,
  className = "",
  hover = true,
  style,
}: {
  children: ReactNode;
  className?: string;
  hover?: boolean;
  style?: React.CSSProperties;
}) {
  return (
    <div
      className={`glass ${hover ? "glass-hover" : ""} ${className}`}
      style={{ padding: 28, ...style }}
    >
      {children}
    </div>
  );
}

/* ---------- Buttons ---------- */
export function PrimaryButton({
  href,
  children,
}: {
  href: string;
  children: ReactNode;
}) {
  return (
    <Link href={href} className="btn btn-primary">
      {children}
      <Icon name="arrow" size={18} />
    </Link>
  );
}

export function GhostButton({
  href,
  children,
}: {
  href: string;
  children: ReactNode;
}) {
  return (
    <Link href={href} className="btn btn-ghost">
      {children}
    </Link>
  );
}

/* ---------- Feature / icon card ---------- */
export function FeatureCard({
  icon,
  title,
  desc,
}: {
  icon: IconName;
  title: string;
  desc: string;
}) {
  return (
    <GlassCard>
      <div
        className="gradient-ring"
        style={{
          width: 52,
          height: 52,
          borderRadius: 14,
          display: "grid",
          placeItems: "center",
          marginBottom: 20,
        }}
      >
        <span className="text-gradient">
          <Icon name={icon} size={24} />
        </span>
      </div>
      <h3 style={{ fontSize: 19, fontWeight: 700 }}>{title}</h3>
      <p style={{ color: "var(--text-muted)", marginTop: 10, fontSize: 15 }}>
        {desc}
      </p>
    </GlassCard>
  );
}

/* ---------- Stat ---------- */
export function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div>
      <div
        className="text-gradient"
        style={{ fontSize: "clamp(2rem,3.4vw,2.8rem)", fontWeight: 800 }}
      >
        {value}
      </div>
      <div style={{ color: "var(--text-muted)", marginTop: 6, fontSize: 14 }}>
        {label}
      </div>
    </div>
  );
}

/* ---------- Illustration media ---------- */
export function IllustrationSlot({
  label = "视觉素材",
  ratio = "16 / 9",
  note,
  imageSrc,
  imageAlt,
}: {
  label?: string;
  ratio?: string;
  note?: string;
  imageSrc?: string;
  imageAlt?: string;
}) {
  if (imageSrc) {
    return (
      <div
        className="glass"
        style={{
          aspectRatio: ratio,
          border: "1px solid var(--border-strong)",
          background: "rgba(255,255,255,0.035)",
        }}
      >
        <Image
          src={imageSrc}
          alt={imageAlt ?? label}
          fill
          sizes="(max-width: 768px) calc(100vw - 48px), 1152px"
          style={{ objectFit: "cover" }}
        />
        <span
          aria-hidden="true"
          style={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(180deg, rgba(6,6,15,0.02), rgba(6,6,15,0.18))",
            pointerEvents: "none",
          }}
        />
      </div>
    );
  }

  return (
    <div
      className="glass"
      role="img"
      aria-label={label}
      style={{
        aspectRatio: ratio,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 10,
        background:
          "repeating-linear-gradient(45deg, rgba(255,255,255,0.02) 0 14px, rgba(255,255,255,0.04) 14px 28px)",
        border: "1px dashed var(--border-strong)",
        textAlign: "center",
        padding: 24,
      }}
    >
      <span
        className="text-gradient"
        style={{ fontSize: 13, letterSpacing: "0.18em" }}
      >
        VISUAL
      </span>
      <span style={{ fontSize: 16, fontWeight: 600 }}>{label}</span>
      <span style={{ fontSize: 13, color: "var(--text-dim)" }}>
        {note ?? "视觉素材加载中"}
      </span>
    </div>
  );
}

/* ---------- Decorative glow orbs ---------- */
export function GlowField() {
  return (
    <>
      <span
        className="glow-orb blue animate-pulse-glow"
        style={{ width: 420, height: 420, top: -120, left: -120 }}
      />
      <span
        className="glow-orb violet animate-pulse-glow"
        style={{ width: 460, height: 460, top: -80, right: -160 }}
      />
    </>
  );
}

/* ---------- Check list item ---------- */
export function CheckItem({ children }: { children: ReactNode }) {
  return (
    <li
      style={{
        display: "flex",
        gap: 12,
        alignItems: "flex-start",
        marginBottom: 14,
      }}
    >
      <span
        className="gradient-ring"
        style={{
          width: 22,
          height: 22,
          borderRadius: 999,
          display: "grid",
          placeItems: "center",
          flexShrink: 0,
          marginTop: 2,
        }}
      >
        <span className="text-gradient">
          <Icon name="check" size={13} />
        </span>
      </span>
      <span style={{ color: "var(--text-muted)", fontSize: 15 }}>{children}</span>
    </li>
  );
}
