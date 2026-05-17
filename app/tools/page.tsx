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
} from "@/components/ui";
import { ChatMock } from "@/components/visuals";
import { Icon, type IconName } from "@/components/icons";

export const metadata: Metadata = {
  title: "AI 工具箱 — 写作 · 营销 · 办公自动化",
  description:
    "HELLO GPT AI 提供 AI 写作、AI 营销文案、AI 办公助手、AI 智能客服、AI 翻译润色与 AI 自动化流程等工具，无需技术背景，一个平台覆盖全部高频场景。",
  alternates: { canonical: "/tools" },
};

const tools: {
  icon: IconName;
  name: string;
  tagline: string;
  desc: string;
  points: string[];
}[] = [
  {
    icon: "write",
    name: "AI 写作",
    tagline: "从空白页到成稿，只需几秒",
    desc: "公众号文章、短视频脚本、邮件、报告、文案大纲——描述主题即可生成结构清晰、可直接使用的内容。",
    points: ["多种文体与语气一键切换", "长文自动分段与提纲", "续写、改写、扩写、缩写", "中英双语同步产出"],
  },
  {
    icon: "megaphone",
    name: "AI 营销文案",
    tagline: "懂平台、懂转化的爆款写手",
    desc: "小红书种草、抖音口播、电商详情、朋友圈、广告语，针对不同平台调性输出高转化文案。",
    points: ["平台风格自适应", "卖点提炼与钩子设计", "批量生成多版本做 A/B", "活动 / 节日营销模板"],
  },
  {
    icon: "briefcase",
    name: "AI 办公助手",
    tagline: "把 office 杂活都包了",
    desc: "会议纪要、PPT 大纲、周报月报、数据总结、邮件回复、待办梳理，让琐碎工作自动完成。",
    points: ["会议录音转纪要", "PPT / 文档大纲生成", "表格数据智能总结", "邮件草拟与润色"],
  },
  {
    icon: "chat",
    name: "AI 智能客服",
    tagline: "7×24 不间断的稳定回复",
    desc: "基于你的知识库自动应答常见问题，话术统一、情绪稳定，复杂问题智能转人工。",
    points: ["知识库训练专属客服", "多渠道接入", "话术统一可管控", "自动转人工与会话总结"],
  },
  {
    icon: "translate",
    name: "AI 翻译润色",
    tagline: "100+ 语言，地道不机械",
    desc: "不仅翻译，更懂语境与行业表达；支持润色、改写与本地化，外贸出海沟通无障碍。",
    points: ["100+ 语言互译", "行业术语与语境优化", "母语级润色改写", "文档批量翻译"],
  },
  {
    icon: "workflow",
    name: "AI 自动化流程",
    tagline: "让流程自己跑起来",
    desc: "把多步骤的重复工作编排成自动流程：采集 → 生成 → 审核 → 分发，解放双手。",
    points: ["可视化流程编排", "定时与触发执行", "多工具数据串联", "结果自动归档与通知"],
  },
];

export default function ToolsPage() {
  return (
    <>
      <section className="section grid-bg" style={{ paddingTop: 84, overflow: "hidden" }}>
        <GlowField />
        <div className="container-x" style={{ textAlign: "center", position: "relative", zIndex: 1, maxWidth: 820, marginInline: "auto" }}>
          <span className="pill"><span className="pill-dot" />AI 工具箱</span>
          <h1 className="h-display" style={{ marginTop: 22 }}>
            一套工具，<span className="text-gradient">搞定所有 AI 活儿</span>
          </h1>
          <p className="lead" style={{ marginTop: 20, marginInline: "auto" }}>
            写作、营销、办公、客服、翻译、自动化——HELLO GPT AI 把最常用的 AI 能力
            做成开箱即用的工具，零门槛，立刻上手。
          </p>
          <div className="cluster" style={{ justifyContent: "center", marginTop: 32 }}>
            <PrimaryButton href="/download">免费下载</PrimaryButton>
            <GhostButton href="/solutions">查看行业方案</GhostButton>
          </div>
        </div>
      </section>

      <Section>
        <div style={{ display: "grid", gap: 22 }}>
          {tools.map((t, i) => (
            <GlassCard key={t.name} hover={false}>
              <div className="split" style={{ gap: 40, alignItems: "flex-start" }}>
                <div style={{ display: "flex", gap: 18 }}>
                  <span
                    className="gradient-ring"
                    style={{ width: 54, height: 54, borderRadius: 15, display: "grid", placeItems: "center", flexShrink: 0 }}
                  >
                    <span className="text-gradient"><Icon name={t.icon} size={24} /></span>
                  </span>
                  <div>
                    <div style={{ fontSize: 12, letterSpacing: "0.12em", color: "var(--text-dim)" }}>
                      工具 {String(i + 1).padStart(2, "0")}
                    </div>
                    <h2 style={{ fontSize: 24, fontWeight: 800, marginTop: 6 }}>{t.name}</h2>
                    <p className="text-gradient" style={{ marginTop: 6, fontSize: 15 }}>{t.tagline}</p>
                    <p style={{ color: "var(--text-muted)", marginTop: 14, fontSize: 15 }}>{t.desc}</p>
                  </div>
                </div>
                <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
                  {t.points.map((p) => (
                    <CheckItem key={p}>{p}</CheckItem>
                  ))}
                </ul>
              </div>
            </GlassCard>
          ))}
        </div>
      </Section>

      <Section grid>
        <div className="split">
          <div className="reveal">
            <Eyebrow>实时体验</Eyebrow>
            <h2 className="h-section" style={{ marginTop: 18 }}>
              所有工具，<span className="text-gradient">同一种简单</span>
            </h2>
            <p className="lead" style={{ marginTop: 18 }}>
              无论用哪个工具，交互方式都一样简单：说出需求，AI 即时产出，
              满意就用，不满意继续追问。这就是我们坚持的「零门槛」。
            </p>
            <ul style={{ listStyle: "none", padding: 0, margin: "26px 0 0" }}>
              <CheckItem>统一交互，学一次全会用</CheckItem>
              <CheckItem>历史记录与收藏，随时复用</CheckItem>
              <CheckItem>团队共享模板与话术库</CheckItem>
            </ul>
          </div>
          <div className="reveal reveal-2"><ChatMock /></div>
        </div>
      </Section>

      <Section>
        <SectionHeading
          eyebrow="工具演示"
          title={<>每个工具都有<span className="text-gradient">配套场景演示</span></>}
          subtitle="把高频任务做成清晰的工具入口，新手也能看懂每一步产出如何发生。"
        />
        <div className="grid-3">
          <IllustrationSlot
            label="AI 写作演示"
            ratio="4 / 3"
            imageSrc="/images/tools-writing-demo.png"
            imageAlt="AI 写作工具演示界面，展示文档编辑器、草稿卡片、语气选项和智能改写流程"
          />
          <IllustrationSlot
            label="AI 营销演示"
            ratio="4 / 3"
            imageSrc="/images/tools-marketing-demo.png"
            imageAlt="AI 营销文案工具演示界面，展示活动素材卡片、广告版本分支和转化趋势看板"
          />
          <IllustrationSlot
            label="AI 自动化演示"
            ratio="4 / 3"
            imageSrc="/images/tools-automation-demo.png"
            imageAlt="AI 自动化流程工具演示界面，展示触发器、AI 处理节点、审核节点、数据同步和通知步骤"
          />
        </div>
      </Section>

      <Section>
        <div className="glass" style={{ padding: "clamp(40px,7vw,72px)", textAlign: "center", position: "relative" }}>
          <GlowField />
          <div style={{ position: "relative", zIndex: 1, maxWidth: 620, margin: "0 auto" }}>
            <h2 className="h-section">准备好让 AI 替你干活了吗？</h2>
            <p className="lead" style={{ marginTop: 16, marginInline: "auto" }}>
              免费注册，立刻使用全部基础工具，无需信用卡。
            </p>
            <div className="cluster" style={{ justifyContent: "center", marginTop: 30 }}>
              <PrimaryButton href="/download">免费下载</PrimaryButton>
            </div>
          </div>
        </div>
      </Section>
    </>
  );
}
