import type { Metadata } from "next";
import {
  Section,
  SectionHeading,
  GlassCard,
  FeatureCard,
  PrimaryButton,
  GhostButton,
  IllustrationSlot,
  GlowField,
  Stat,
} from "@/components/ui";
import type { IconName } from "@/components/icons";

export const metadata: Metadata = {
  title: "关于我们 — 使命与愿景",
  description:
    "HELLO GPT AI 致力于消除 AI 使用门槛，让个人与企业都能用 AI 提升效率、释放创造力。了解我们的使命、愿景与价值观。",
  alternates: { canonical: "/about" },
};

const values: { icon: IconName; t: string; d: string }[] = [
  { icon: "users", t: "以用户为先", d: "我们衡量成功的唯一标准，是用户是否真的更高效、更轻松。" },
  { icon: "spark", t: "极致简单", d: "把复杂留给自己，把简单交给用户。能少一步，绝不多一步。" },
  { icon: "shield", t: "可信赖", d: "数据安全与结果可靠是底线，信任需要每一次交互去守护。" },
  { icon: "rocket", t: "持续进化", d: "AI 在飞速发展，我们也保持快速学习与迭代，与用户一起成长。" },
];

export default function AboutPage() {
  return (
    <>
      <section className="section grid-bg" style={{ paddingTop: 84, overflow: "hidden" }}>
        <GlowField />
        <div className="container-x" style={{ textAlign: "center", position: "relative", zIndex: 1, maxWidth: 820, marginInline: "auto" }}>
          <span className="pill"><span className="pill-dot" />关于 HELLO GPT AI</span>
          <h1 className="h-display" style={{ marginTop: 22 }}>
            让 AI 成为<span className="text-gradient">每个人的超能力</span>
          </h1>
          <p className="lead" style={{ marginTop: 20, marginInline: "auto" }}>
            我们相信，先进的 AI 不应只属于技术专家。HELLO GPT AI 存在的意义，
            就是把强大的 AI 能力，变成人人都能轻松上手的日常工具。
          </p>
        </div>
      </section>

      <Section>
        <div className="grid-3">
          <GlassCard hover={false}>
            <div className="text-gradient" style={{ fontSize: 13, letterSpacing: "0.16em" }}>MISSION · 使命</div>
            <h3 style={{ fontSize: 20, fontWeight: 800, marginTop: 14 }}>消除 AI 的使用门槛</h3>
            <p style={{ color: "var(--text-muted)", marginTop: 12, fontSize: 15 }}>
              让没有任何技术背景的个人和企业，也能轻松用 AI 完成工作、创造价值。
            </p>
          </GlassCard>
          <GlassCard hover={false}>
            <div className="text-gradient" style={{ fontSize: 13, letterSpacing: "0.16em" }}>VISION · 愿景</div>
            <h3 style={{ fontSize: 20, fontWeight: 800, marginTop: 14 }}>人人皆可 AI</h3>
            <p style={{ color: "var(--text-muted)", marginTop: 12, fontSize: 15 }}>
              成为华语世界最受信赖的智能 AI 服务平台，让 AI 提效成为一种习惯。
            </p>
          </GlassCard>
          <GlassCard hover={false}>
            <div className="text-gradient" style={{ fontSize: 13, letterSpacing: "0.16em" }}>VALUES · 价值观</div>
            <h3 style={{ fontSize: 20, fontWeight: 800, marginTop: 14 }}>简单、可信、向前</h3>
            <p style={{ color: "var(--text-muted)", marginTop: 12, fontSize: 15 }}>
              对用户简单，对数据负责，对未来保持进化——这是我们的行事准则。
            </p>
          </GlassCard>
        </div>
      </Section>

      <Section grid>
        <div className="split">
          <div className="reveal">
            <SectionHeading
              eyebrow="我们的故事"
              center={false}
              title={<>因为我们也曾<span className="text-gradient">被复杂困住</span></>}
            />
            <p style={{ color: "var(--text-muted)", fontSize: 15.5, lineHeight: 1.9 }}>
              AI 工具越来越强，但对大多数人来说，门槛依然很高：要学指令、要试模型、
              要在十几个工具间切换。我们见过太多人「想用却不会用」。
            </p>
            <p style={{ color: "var(--text-muted)", fontSize: 15.5, lineHeight: 1.9, marginTop: 14 }}>
              于是我们决定做一件事：把复杂全部收进后台，只把「说出需求 → 得到结果」
              留给用户。这就是 HELLO GPT AI——一个为「非技术的你」而生的 AI 平台。
            </p>
          </div>
          <div className="reveal reveal-2">
            <IllustrationSlot
              label="团队 / 品牌故事插图"
              ratio="4 / 3"
              imageSrc="/images/about-brand-story.png"
              imageAlt="HELLO GPT AI 品牌故事插图，展示围绕 AI 助手核心协作的抽象团队、信任标识和简化后的产品界面"
            />
          </div>
        </div>
      </Section>

      <Section>
        <SectionHeading
          eyebrow="价值观"
          title={<>支撑我们每个决定的<span className="text-gradient">四条准则</span></>}
        />
        <div className="grid-4">
          {values.map((v) => (
            <FeatureCard key={v.t} icon={v.icon} title={v.t} desc={v.d} />
          ))}
        </div>
      </Section>

      <Section>
        <div className="glass" style={{ padding: "44px 32px" }}>
          <div className="grid-4" style={{ textAlign: "center", gap: 28 }}>
            <Stat value="2023" label="品牌成立" />
            <Stat value="50万+" label="服务用户" />
            <Stat value="20+" label="行业覆盖" />
            <Stat value="全球" label="服务范围" />
          </div>
        </div>
      </Section>

      <Section grid>
        <div className="grid-2">
          <GlassCard hover={false}>
            <h3 style={{ fontSize: 20, fontWeight: 800 }}>联系我们</h3>
            <p style={{ color: "var(--text-muted)", marginTop: 12, fontSize: 15 }}>
              企业合作、媒体采访或产品建议，欢迎随时联系。
            </p>
            <p style={{ color: "var(--text-muted)", marginTop: 16, fontSize: 15 }}>
              商务合作：hello@hellogptai.com<br />
              用户支持：support@hellogptai.com
            </p>
          </GlassCard>
          <GlassCard hover={false}>
            <h3 style={{ fontSize: 20, fontWeight: 800 }}>加入我们</h3>
            <p style={{ color: "var(--text-muted)", marginTop: 12, fontSize: 15 }}>
              如果你也相信「人人皆可 AI」，欢迎加入我们，一起把这件事做成。
            </p>
            <div style={{ marginTop: 18 }}>
              <GhostButton href="/blog">查看在招职位</GhostButton>
            </div>
          </GlassCard>
        </div>
      </Section>

      <Section>
        <div className="glass" style={{ padding: "clamp(40px,7vw,72px)", textAlign: "center", position: "relative" }}>
          <GlowField />
          <div style={{ position: "relative", zIndex: 1, maxWidth: 620, margin: "0 auto" }}>
            <h2 className="h-section">和我们一起，让 AI 更简单</h2>
            <p className="lead" style={{ marginTop: 16, marginInline: "auto" }}>
              立即免费体验，或预约一次面向团队的深度演示。
            </p>
            <div className="cluster" style={{ justifyContent: "center", marginTop: 30 }}>
              <PrimaryButton href="/download">免费下载</PrimaryButton>
              <GhostButton href="/solutions">预约企业演示</GhostButton>
            </div>
          </div>
        </div>
      </Section>
    </>
  );
}
