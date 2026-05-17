import type { Metadata } from "next";
import Link from "next/link";
import {
  Section,
  SectionHeading,
  GlassCard,
  PrimaryButton,
  GhostButton,
  GlowField,
} from "@/components/ui";
import { Icon } from "@/components/icons";

export const metadata: Metadata = {
  title: "价格 — 免费开始，按需升级",
  description:
    "HELLO GPT AI 定价透明：个人永久免费版、专业版 ¥59/月、企业版按需定制。无需信用卡即可开始，随时取消。",
  alternates: { canonical: "/pricing" },
};

const plans = [
  {
    name: "免费版",
    price: "¥0",
    unit: "/ 永久",
    note: "适合个人尝鲜与轻度使用",
    cta: "免费开始",
    hot: false,
    features: [
      "AI 写作 / 翻译基础能力",
      "每日 30 次生成额度",
      "10+ 常用场景模板",
      "历史记录与收藏",
      "社区与帮助中心支持",
    ],
  },
  {
    name: "专业版",
    price: "¥59",
    unit: "/ 月",
    note: "适合高频创作者与小团队",
    cta: "立即升级",
    hot: true,
    features: [
      "全部 6 大 AI 工具无限使用",
      "高级模型与更长上下文",
      "营销 / 办公 / 客服全模板库",
      "团队共享模板与话术库（5 人）",
      "自动化流程（基础版）",
      "优先客服支持",
    ],
  },
  {
    name: "企业版",
    price: "定制",
    unit: "",
    note: "适合规模化团队与合规需求",
    cta: "联系我们",
    hot: false,
    features: [
      "包含专业版全部功能",
      "不限席位与团队空间",
      "权限管理与审计日志",
      "品牌知识库 / 专属模型",
      "私有化部署与合规支持",
      "专属客户成功经理",
    ],
  },
];

const compare: { label: string; free: string; pro: string; ent: string }[] = [
  { label: "AI 工具数量", free: "基础 2 项", pro: "全部 6 项", ent: "全部 6 项" },
  { label: "生成额度", free: "30 次 / 日", pro: "无限", ent: "无限" },
  { label: "模板库", free: "基础", pro: "完整", ent: "完整 + 定制" },
  { label: "团队席位", free: "1", pro: "5", ent: "不限" },
  { label: "自动化流程", free: "—", pro: "基础", ent: "高级 + 编排" },
  { label: "权限与审计", free: "—", pro: "—", ent: "✓" },
  { label: "私有化部署", free: "—", pro: "—", ent: "✓" },
  { label: "支持等级", free: "社区", pro: "优先", ent: "专属经理" },
];

const faqs = [
  { q: "免费版会一直免费吗？", a: "会。免费版永久可用，覆盖基础写作与翻译能力，适合个人日常轻度使用。" },
  { q: "可以随时升级或降级吗？", a: "可以。套餐支持随时升级、降级或取消，变更按周期生效，不绑定长期合约。" },
  { q: "企业版如何收费？", a: "企业版根据席位规模、部署方式与定制需求报价，欢迎联系顾问获取专属方案。" },
  { q: "支持哪些支付方式？", a: "支持主流在线支付方式，企业可申请对公转账与发票。" },
];

export default function PricingPage() {
  return (
    <>
      <section className="section grid-bg" style={{ paddingTop: 84, overflow: "hidden" }}>
        <GlowField />
        <div className="container-x" style={{ textAlign: "center", position: "relative", zIndex: 1, maxWidth: 760, marginInline: "auto" }}>
          <span className="pill"><span className="pill-dot" />透明定价</span>
          <h1 className="h-display" style={{ marginTop: 22 }}>
            从免费开始，<span className="text-gradient">按需升级</span>
          </h1>
          <p className="lead" style={{ marginTop: 20, marginInline: "auto" }}>
            没有隐藏费用，没有长期合约。先免费体验核心能力，确认有效再升级。
          </p>
        </div>
      </section>

      <Section>
        <div className="grid-3" style={{ alignItems: "stretch" }}>
          {plans.map((p) => (
            <GlassCard
              key={p.name}
              hover={false}
              style={{
                display: "flex",
                flexDirection: "column",
                ...(p.hot ? { borderColor: "var(--violet)", boxShadow: "var(--glow-violet)" } : {}),
              }}
            >
              {p.hot && (
                <span className="pill" style={{ alignSelf: "flex-start", marginBottom: 16 }}>
                  <span className="pill-dot" /> 最受欢迎
                </span>
              )}
              <div style={{ fontSize: 16, color: "var(--text-muted)" }}>{p.name}</div>
              <div style={{ marginTop: 10 }}>
                <span style={{ fontSize: 42, fontWeight: 800 }}>{p.price}</span>
                <span style={{ color: "var(--text-dim)", fontSize: 15 }}> {p.unit}</span>
              </div>
              <p style={{ color: "var(--text-dim)", fontSize: 14, marginTop: 8 }}>{p.note}</p>
              <ul style={{ listStyle: "none", padding: 0, margin: "22px 0", flex: 1 }}>
                {p.features.map((f) => (
                  <li key={f} style={{ display: "flex", gap: 10, marginBottom: 13, fontSize: 14.5, color: "var(--text-muted)" }}>
                    <span className="text-gradient" style={{ flexShrink: 0 }}>
                      <Icon name="check" size={16} />
                    </span>
                    {f}
                  </li>
                ))}
              </ul>
              <Link
                href="/pricing"
                className={p.hot ? "btn btn-primary" : "btn btn-ghost"}
                style={{ width: "100%" }}
              >
                {p.cta}
              </Link>
            </GlassCard>
          ))}
        </div>
        <p style={{ textAlign: "center", color: "var(--text-dim)", marginTop: 24, fontSize: 13 }}>
          所有套餐均无需信用卡即可开始 · 价格含税 · 可随时取消
        </p>
      </Section>

      <Section grid>
        <SectionHeading
          eyebrow="功能对比"
          title={<>看清每个套餐<span className="text-gradient">到底有什么</span></>}
        />
        <div className="glass" style={{ padding: 0, overflow: "auto" }}>
          <table style={{ width: "100%", borderCollapse: "collapse", minWidth: 640 }}>
            <thead>
              <tr style={{ background: "rgba(255,255,255,0.03)" }}>
                {["功能", "免费版", "专业版", "企业版"].map((h) => (
                  <th
                    key={h}
                    style={{
                      textAlign: "left",
                      padding: "16px 20px",
                      fontSize: 14,
                      borderBottom: "1px solid var(--border)",
                    }}
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {compare.map((r) => (
                <tr key={r.label}>
                  <td style={{ padding: "14px 20px", fontSize: 14, borderBottom: "1px solid var(--border)" }}>
                    {r.label}
                  </td>
                  {[r.free, r.pro, r.ent].map((v, i) => (
                    <td
                      key={i}
                      style={{
                        padding: "14px 20px",
                        fontSize: 14,
                        color: v === "—" ? "var(--text-dim)" : "var(--text-muted)",
                        borderBottom: "1px solid var(--border)",
                      }}
                    >
                      {v}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      <Section>
        <SectionHeading eyebrow="价格相关问题" title={<>关于付费，<span className="text-gradient">你可能想问</span></>} />
        <div style={{ maxWidth: 820, margin: "0 auto", display: "grid", gap: 16 }}>
          {faqs.map((f) => (
            <GlassCard key={f.q} hover={false}>
              <strong style={{ fontSize: 16 }}>{f.q}</strong>
              <p style={{ color: "var(--text-muted)", marginTop: 10, fontSize: 15 }}>{f.a}</p>
            </GlassCard>
          ))}
        </div>
      </Section>

      <Section>
        <div className="glass" style={{ padding: "clamp(40px,7vw,72px)", textAlign: "center", position: "relative" }}>
          <GlowField />
          <div style={{ position: "relative", zIndex: 1, maxWidth: 620, margin: "0 auto" }}>
            <h2 className="h-section">先免费试试，再决定也不迟</h2>
            <p className="lead" style={{ marginTop: 16, marginInline: "auto" }}>
              30 秒注册，立即开始你的第一个 AI 任务。
            </p>
            <div className="cluster" style={{ justifyContent: "center", marginTop: 30 }}>
              <PrimaryButton href="/download">免费下载</PrimaryButton>
              <GhostButton href="/about">联系销售</GhostButton>
            </div>
          </div>
        </div>
      </Section>
    </>
  );
}
