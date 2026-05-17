import type { Metadata } from "next";
import {
  Section,
  SectionHeading,
  GlassCard,
  PrimaryButton,
  GhostButton,
  IllustrationSlot,
  GlowField,
} from "@/components/ui";
import { Icon } from "@/components/icons";

export const metadata: Metadata = {
  title: "资源中心 — 教程 · 提示词 · 案例",
  description:
    "HELLO GPT AI 资源中心：从零开始的 AI 使用教程、可直接套用的提示词库、真实案例研究与 AI 行业洞察，帮你把 AI 用得更好。",
  alternates: { canonical: "/blog" },
};

const categories = [
  { icon: "doc", name: "使用教程", n: 48 },
  { icon: "spark", name: "提示词库", n: 120 },
  { icon: "chart", name: "案例研究", n: 26 },
  { icon: "rocket", name: "产品动态", n: 34 },
  { icon: "brain", name: "AI 洞察", n: 19 },
] as const;

const featured = {
  tag: "新手必读",
  title: "零基础 7 天：从不会用 AI 到每天靠它省 2 小时",
  desc: "一份面向完全新手的实操路线图，带你用 HELLO GPT AI 把写作、办公与营销逐步交给 AI。",
};

const posts = [
  { tag: "教程", title: "10 分钟搭建你的第一个 AI 自动化流程", read: "8 分钟" },
  { tag: "提示词", title: "30 个高转化小红书文案提示词（可直接抄）", read: "6 分钟" },
  { tag: "案例", title: "一家跨境电商如何用 AI 把上新效率提升 10 倍", read: "10 分钟" },
  { tag: "办公", title: "把会议纪要交给 AI：从录音到行动项只要 1 分钟", read: "5 分钟" },
  { tag: "营销", title: "AI 写广告语的 5 个套路与 3 个坑", read: "7 分钟" },
  { tag: "洞察", title: "2026，普通人该如何与 AI 协作？", read: "9 分钟" },
];

export default function BlogPage() {
  return (
    <>
      <section className="section grid-bg" style={{ paddingTop: 84, overflow: "hidden" }}>
        <GlowField />
        <div className="container-x" style={{ textAlign: "center", position: "relative", zIndex: 1, maxWidth: 820, marginInline: "auto" }}>
          <span className="pill"><span className="pill-dot" />资源中心</span>
          <h1 className="h-display" style={{ marginTop: 22 }}>
            把 AI <span className="text-gradient">用得更好</span>
          </h1>
          <p className="lead" style={{ marginTop: 20, marginInline: "auto" }}>
            教程、提示词、案例与洞察，全部用大白话写给「想用好 AI 的你」。
          </p>
          <div className="cluster" style={{ justifyContent: "center", marginTop: 28 }}>
            <div
              className="glass"
              style={{ display: "flex", alignItems: "center", gap: 10, padding: "12px 18px", width: "min(440px,90vw)" }}
            >
              <span className="text-gradient"><Icon name="search" size={18} /></span>
              <span style={{ color: "var(--text-dim)", fontSize: 14 }}>搜索教程、提示词或案例…</span>
            </div>
          </div>
        </div>
      </section>

      <Section>
        <div className="cluster" style={{ justifyContent: "center" }}>
          {categories.map((c) => (
            <div key={c.name} className="pill" style={{ padding: "10px 18px", fontSize: 14 }}>
              <span className="text-gradient"><Icon name={c.icon} size={15} /></span>
              {c.name}
              <span style={{ color: "var(--text-dim)" }}>{c.n}</span>
            </div>
          ))}
        </div>
      </Section>

      <Section>
        <GlassCard hover={false}>
          <div className="split" style={{ gap: 40 }}>
            <div>
              <span className="pill" style={{ marginBottom: 16 }}>
                <span className="pill-dot" />{featured.tag}
              </span>
              <h2 style={{ fontSize: "clamp(1.6rem,3vw,2.2rem)", fontWeight: 800 }}>
                {featured.title}
              </h2>
              <p style={{ color: "var(--text-muted)", marginTop: 16, fontSize: 15.5 }}>
                {featured.desc}
              </p>
              <div style={{ marginTop: 26 }}>
                <PrimaryButton href="/blog">阅读全文</PrimaryButton>
              </div>
            </div>
            <IllustrationSlot
              label="精选文章封面插图"
              ratio="4 / 3"
              imageSrc="/images/blog-featured-cover.png"
              imageAlt="AI 新手学习路线精选文章封面，展示教程卡片、提示词素材、学习进度路径和智能助手引导"
            />
          </div>
        </GlassCard>
      </Section>

      <Section grid>
        <SectionHeading
          eyebrow="最新文章"
          title={<>持续更新的<span className="text-gradient">实战内容</span></>}
        />
        <div className="grid-3">
          {posts.map((p) => (
            <GlassCard key={p.title}>
              <IllustrationSlot
                label="文章封面"
                ratio="16 / 9"
                imageSrc="/images/blog-post-cover.png"
                imageAlt={`${p.title}文章封面，画面展示 AI 教程、提示词、案例图表和自动化节点组成的资源中心`}
              />
              <div style={{ marginTop: 18 }}>
                <span className="pill" style={{ padding: "4px 12px", fontSize: 12 }}>{p.tag}</span>
                <h3 style={{ fontSize: 17, fontWeight: 700, marginTop: 14, lineHeight: 1.4 }}>
                  {p.title}
                </h3>
                <div style={{ color: "var(--text-dim)", fontSize: 13, marginTop: 14 }}>
                  阅读约 {p.read}
                </div>
              </div>
            </GlassCard>
          ))}
        </div>
        <div style={{ textAlign: "center", marginTop: 40 }}>
          <GhostButton href="/blog">浏览全部文章</GhostButton>
        </div>
      </Section>

      <Section>
        <div className="glass" style={{ padding: "clamp(40px,7vw,72px)", textAlign: "center", position: "relative" }}>
          <GlowField />
          <div style={{ position: "relative", zIndex: 1, maxWidth: 600, margin: "0 auto" }}>
            <h2 className="h-section">每周一封，<span className="text-gradient">AI 提效干货</span></h2>
            <p className="lead" style={{ marginTop: 16, marginInline: "auto" }}>
              订阅 HELLO GPT AI 周报，第一时间收到新教程、新模板与新功能。
            </p>
            <div
              className="cluster"
              style={{ justifyContent: "center", marginTop: 28, gap: 12 }}
            >
              <div
                className="glass"
                style={{ padding: "13px 20px", color: "var(--text-dim)", fontSize: 14, minWidth: 240 }}
              >
                输入你的邮箱…
              </div>
              <PrimaryButton href="/blog">免费订阅</PrimaryButton>
            </div>
          </div>
        </div>
      </Section>
    </>
  );
}
