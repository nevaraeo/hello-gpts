import type { Metadata } from "next";
import {
  Section,
  SectionHeading,
  Eyebrow,
  GlassCard,
  PrimaryButton,
  GhostButton,
  IllustrationSlot,
  GlowField,
  CheckItem,
  Stat,
} from "@/components/ui";
import { DashboardMock } from "@/components/visuals";
import { Icon, type IconName } from "@/components/icons";

export const metadata: Metadata = {
  title: "解决方案 — 个人 · 团队 · 企业 AI 提效",
  description:
    "面向个人创作者、营销人员、电商卖家、企业团队与 AI 初学者的场景化 AI 解决方案。HELLO GPT AI 帮你提升效率、内容力、营销力与办公自动化水平。",
  alternates: { canonical: "/solutions" },
};

const solutions: {
  icon: IconName;
  tag: string;
  title: string;
  pain: string;
  gains: string[];
}[] = [
  {
    icon: "spark",
    tag: "个人 / 创作者",
    title: "灵感不枯竭，更新不掉线",
    pain: "选题难、写得慢、更新断更，创作内耗严重。",
    gains: ["选题与脚本批量生成", "一稿多版本快速迭代", "多平台文案一键适配", "建立个人内容资料库"],
  },
  {
    icon: "megaphone",
    tag: "营销人员",
    title: "更快产出，更高 ROI",
    pain: "活动节奏快、文案需求多、人手永远不够。",
    gains: ["活动方案与文案一站生成", "多版本 A/B 素材", "投放话术与落地页文案", "营销日历模板复用"],
  },
  {
    icon: "briefcase",
    tag: "电商卖家",
    title: "上新提速，客服不愁",
    pain: "商品多、上新急、跨境语言与客服压力大。",
    gains: ["标题 / 卖点 / 详情批量产出", "多语言本地化", "智能客服自动应答", "评价回复与售后话术"],
  },
  {
    icon: "building",
    tag: "企业团队",
    title: "统一能力，规模化提效",
    pain: "工具分散、话术不统一、数据安全难保障。",
    gains: ["团队协作与权限管理", "品牌话术库与模板中心", "用量统计与成本管控", "私有化部署与合规方案"],
  },
  {
    icon: "users",
    tag: "AI 初学者",
    title: "零基础，也能玩转 AI",
    pain: "想用 AI 但不知从何下手，怕复杂、怕踩坑。",
    gains: ["新手引导与场景模板", "提示词库即点即用", "图文教程与案例", "社区与客服答疑"],
  },
];

export default function SolutionsPage() {
  return (
    <>
      <section className="section grid-bg" style={{ paddingTop: 84, overflow: "hidden" }}>
        <GlowField />
        <div className="container-x" style={{ textAlign: "center", position: "relative", zIndex: 1, maxWidth: 820, marginInline: "auto" }}>
          <span className="pill"><span className="pill-dot" />场景化解决方案</span>
          <h1 className="h-display" style={{ marginTop: 22 }}>
            适合你的<span className="text-gradient"> AI 提效方案</span>
          </h1>
          <p className="lead" style={{ marginTop: 20, marginInline: "auto" }}>
            从一个人到一支团队，HELLO GPT AI 针对不同角色提供贴合实际的落地方案，
            让 AI 真正为你的目标服务。
          </p>
          <div className="cluster" style={{ justifyContent: "center", marginTop: 32 }}>
            <PrimaryButton href="/download">免费下载</PrimaryButton>
            <GhostButton href="/about">预约企业演示</GhostButton>
          </div>
        </div>
      </section>

      <Section>
        <div style={{ display: "grid", gap: 22 }}>
          {solutions.map((s, i) => (
            <GlassCard key={s.tag} hover={false}>
              <div className="split" style={{ gap: 44, alignItems: "flex-start" }}>
                <div>
                  <div className="cluster" style={{ alignItems: "center", gap: 14 }}>
                    <span
                      className="gradient-ring"
                      style={{ width: 50, height: 50, borderRadius: 14, display: "grid", placeItems: "center" }}
                    >
                      <span className="text-gradient"><Icon name={s.icon} size={22} /></span>
                    </span>
                    <span style={{ fontSize: 12, letterSpacing: "0.12em", color: "var(--text-dim)" }}>
                      方案 {String(i + 1).padStart(2, "0")} · {s.tag}
                    </span>
                  </div>
                  <h2 style={{ fontSize: 24, fontWeight: 800, marginTop: 16 }}>{s.title}</h2>
                  <p style={{ color: "var(--text-muted)", marginTop: 12, fontSize: 15 }}>
                    <span style={{ color: "var(--text-dim)" }}>典型痛点：</span>
                    {s.pain}
                  </p>
                </div>
                <div>
                  <div style={{ fontSize: 13, color: "var(--text-dim)", marginBottom: 14 }}>
                    HELLO GPT AI 如何帮你
                  </div>
                  <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
                    {s.gains.map((g) => (
                      <CheckItem key={g}>{g}</CheckItem>
                    ))}
                  </ul>
                </div>
              </div>
            </GlassCard>
          ))}
        </div>
      </Section>

      <Section grid>
        <div className="split">
          <div className="reveal">
            <Eyebrow>企业 AI 解决方案</Eyebrow>
            <h2 className="h-section" style={{ marginTop: 18 }}>
              为团队打造的<span className="text-gradient">专属 AI 中台</span>
            </h2>
            <p className="lead" style={{ marginTop: 18 }}>
              统一的能力入口、可管控的品牌话术、清晰的用量与成本视图，
              以及满足合规要求的私有化部署，让 AI 在组织内安全规模化落地。
            </p>
            <ul style={{ listStyle: "none", padding: 0, margin: "26px 0 0" }}>
              <CheckItem>团队空间、角色权限与审计日志</CheckItem>
              <CheckItem>品牌知识库与统一话术训练</CheckItem>
              <CheckItem>用量看板与成本预算管理</CheckItem>
              <CheckItem>私有化 / 专属模型与合规支持</CheckItem>
            </ul>
            <div style={{ marginTop: 30 }}>
              <PrimaryButton href="/about">联系企业顾问</PrimaryButton>
            </div>
          </div>
          <div className="reveal reveal-2"><DashboardMock /></div>
        </div>
      </Section>

      <Section>
        <div className="glass" style={{ padding: "40px 32px" }}>
          <div className="grid-4" style={{ textAlign: "center", gap: 28 }}>
            <Stat value="10x" label="内容产出提速" />
            <Stat value="80%" label="重复工作减少" />
            <Stat value="60%" label="综合成本下降" />
            <Stat value="30天" label="平均见效周期" />
          </div>
        </div>
      </Section>

      <Section>
        <SectionHeading
          eyebrow="落地示意"
          title={<>方案如何在你的团队中<span className="text-gradient">跑起来</span></>}
          subtitle="从需求收集、内容生成、团队审核到发布复盘，关键步骤都能被清晰编排、追踪和优化。"
        />
        <IllustrationSlot
          label="解决方案落地流程插图"
          ratio="16 / 7"
          imageSrc="/images/solutions-workflow.png"
          imageAlt="团队 AI 解决方案落地流程图，展示需求收集、AI 生成、团队审核、发布分发和数据复盘的连续步骤"
        />
      </Section>

      <Section>
        <div className="glass" style={{ padding: "clamp(40px,7vw,72px)", textAlign: "center", position: "relative" }}>
          <GlowField />
          <div style={{ position: "relative", zIndex: 1, maxWidth: 620, margin: "0 auto" }}>
            <h2 className="h-section">把方案变成结果，从今天开始</h2>
            <p className="lead" style={{ marginTop: 16, marginInline: "auto" }}>
              个人可免费开始；团队可预约 1 对 1 演示，量身定制落地路径。
            </p>
            <div className="cluster" style={{ justifyContent: "center", marginTop: 30 }}>
              <PrimaryButton href="/download">免费下载</PrimaryButton>
              <GhostButton href="/about">预约企业演示</GhostButton>
            </div>
          </div>
        </div>
      </Section>
    </>
  );
}
