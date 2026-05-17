import Link from "next/link";
import {
  Section,
  SectionHeading,
  Eyebrow,
  GlassCard,
  FeatureCard,
  PrimaryButton,
  GhostButton,
  Stat,
  IllustrationSlot,
  GlowField,
  CheckItem,
} from "@/components/ui";
import { ChatMock, DashboardMock } from "@/components/visuals";
import { Icon, type IconName } from "@/components/icons";

/* ============ 数据 ============ */
const capabilities: { icon: IconName; title: string; desc: string }[] = [
  { icon: "write", title: "AI 写作", desc: "文章、脚本、邮件、报告一键生成，从空白页到成稿只需几秒。" },
  { icon: "megaphone", title: "AI 营销文案", desc: "小红书、抖音、电商详情、广告语，懂平台、懂转化的爆款文案。" },
  { icon: "briefcase", title: "AI 办公助手", desc: "会议纪要、PPT 大纲、数据总结、待办梳理，office 杂活全包。" },
  { icon: "chat", title: "AI 智能客服", desc: "7×24 自动回复，话术统一、情绪稳定，常见问题一秒响应。" },
  { icon: "translate", title: "AI 翻译润色", desc: "100+ 语言互译，地道润色与改写，外贸出海沟通无障碍。" },
  { icon: "workflow", title: "AI 自动化流程", desc: "把重复劳动交给 AI，串联多步骤任务，让流程自己跑起来。" },
];

const audiences: { icon: IconName; tag: string; title: string; desc: string }[] = [
  { icon: "spark", tag: "个人 / 创作者", title: "灵感不断，产能翻倍", desc: "从选题到成稿，AI 帮你把创意快速变成内容，告别拖延与灵感枯竭。" },
  { icon: "megaphone", tag: "营销人员", title: "更快产出，更高转化", desc: "批量生成多平台文案与活动方案，A/B 测试更轻松，ROI 更可控。" },
  { icon: "briefcase", tag: "电商卖家", title: "上新提速，详情更香", desc: "标题、卖点、详情、客服话术一站搞定，跨境多语言同步输出。" },
  { icon: "building", tag: "企业团队", title: "统一能力，规模提效", desc: "团队协作、品牌话术库、权限管理与私有化部署，安全合规可落地。" },
];

const steps = [
  { n: "01", t: "说出你的需求", d: "用大白话描述要做什么，或直接选择一个场景模板，无需学习复杂指令。" },
  { n: "02", t: "AI 即时生成", d: "几秒内产出多个高质量版本，可继续追问、改写、扩写或调整语气。" },
  { n: "03", t: "一键应用与复用", d: "保存到资料库、沉淀为团队模板，或接入自动化流程持续产出。" },
];

const reasons: { icon: IconName; t: string; d: string }[] = [
  { icon: "users", t: "无需技术背景", d: "不用写代码、不用学 Prompt 工程，会打字就会用。" },
  { icon: "bolt", t: "几分钟上手", d: "开箱即用的场景模板，注册即可立刻开始第一个任务。" },
  { icon: "globe", t: "多场景适用", d: "写作、营销、办公、客服、翻译、自动化，一个平台全覆盖。" },
  { icon: "clock", t: "大幅提效", d: "把数小时的重复工作压缩到几分钟，专注更有价值的事。" },
  { icon: "chart", t: "节省成本", d: "一个订阅替代多个工具与外包，团队投入更可控。" },
  { icon: "shield", t: "安全可信", d: "数据加密、权限管理、企业级合规，放心交给 AI。" },
];

const testimonials = [
  { name: "林小姐", role: "自媒体创作者", text: "以前憋一篇推文要两小时，现在十分钟出三个版本，更新频率直接翻倍。" },
  { name: "张经理", role: "电商运营负责人", text: "上新季全店详情和客服话术都靠它，团队加班少了，转化反而更稳。" },
  { name: "Wang", role: "外贸创业者", text: "多语言翻译和润色非常地道，跟海外客户沟通顺畅了不止一个档次。" },
];

const faqs = [
  { q: "我没有任何技术背景，能用得起来吗？", a: "完全可以。HELLO GPT AI 主打“会打字就会用”，所有功能都用大白话交互，并提供丰富的场景模板，几分钟即可完成第一个任务。" },
  { q: "适合个人还是企业？", a: "两者都适合。个人有免费与专业版，企业有团队协作、品牌话术库、权限管理与私有化部署等能力，可随规模平滑升级。" },
  { q: "支持哪些场景？", a: "AI 写作、营销文案、办公助手、智能客服、翻译润色与自动化流程，覆盖内容生产到日常办公的高频场景。" },
  { q: "数据安全如何保障？", a: "全链路加密传输与存储，支持企业级权限管理与合规要求，企业版可申请数据隔离与私有化部署方案。" },
  { q: "可以先免费试用吗？", a: "可以。提供永久免费的入门版，无需信用卡即可体验核心能力，满意后再升级。" },
];

export default function Home() {
  return (
    <>
      {/* ============ HERO ============ */}
      <section className="section grid-bg" style={{ paddingTop: 84, overflow: "hidden" }}>
        <GlowField />
        <div className="container-x split" style={{ position: "relative", zIndex: 1 }}>
          <div className="reveal">
            <span className="pill">
              <span className="pill-dot" />
              新一代智能 AI 服务平台
            </span>
            <h1 className="h-display" style={{ marginTop: 22 }}>
              <span
                style={{
                  display: "block",
                  fontSize: "0.4em",
                  fontWeight: 700,
                  letterSpacing: "0.14em",
                  color: "var(--text-muted)",
                  marginBottom: 12,
                }}
              >
                HELLO GPT AI
              </span>
              让每个人都能轻松<span className="text-gradient"> 用上 AI</span>
            </h1>
            <p className="lead" style={{ marginTop: 22 }}>
              HELLO GPT AI 把 GPT 与各类 AI 工具装进一个简单好用的平台。
              无需技术背景，几分钟上手 AI 写作、营销、办公自动化与企业解决方案——
              效率更高，成本更低。
            </p>
            <div className="cluster" style={{ marginTop: 32 }}>
              <PrimaryButton href="/download">免费下载</PrimaryButton>
              <GhostButton href="/tools">
                <Icon name="play" size={16} /> 查看 AI 工具
              </GhostButton>
            </div>
            <div
              className="cluster"
              style={{ marginTop: 30, gap: 28, color: "var(--text-dim)", fontSize: 13 }}
            >
              <span>✓ 永久免费版</span>
              <span>✓ 无需信用卡</span>
              <span>✓ 几分钟上手</span>
            </div>
          </div>

          <div className="reveal reveal-2">
            <ChatMock />
          </div>
        </div>
      </section>

      {/* ============ 信任条 ============ */}
      <Section className="section" >
        <div
          className="glass"
          style={{ padding: "28px 32px" }}
        >
          <div
            className="grid-4"
            style={{ gap: 28, textAlign: "center" }}
          >
            <Stat value="50万+" label="个人与团队用户" />
            <Stat value="1,200万+" label="累计生成内容" />
            <Stat value="80%" label="平均节省的工时" />
            <Stat value="4.9/5" label="用户满意度" />
          </div>
        </div>
        <p style={{ textAlign: "center", color: "var(--text-dim)", marginTop: 22, fontSize: 13 }}>
          受到创作者、营销团队、电商卖家与企业团队的信赖
        </p>
      </Section>

      {/* ============ 核心能力 ============ */}
      <Section id="capabilities">
        <SectionHeading
          eyebrow="核心能力"
          title={<>一个平台，<span className="text-gradient">覆盖全部高频场景</span></>}
          subtitle="无需在多个工具间来回切换。从内容创作到日常办公，HELLO GPT AI 帮你一站式搞定。"
        />
        <div className="grid-3">
          {capabilities.map((c) => (
            <FeatureCard key={c.title} icon={c.icon} title={c.title} desc={c.desc} />
          ))}
        </div>
      </Section>

      {/* ============ AI 工具展示 ============ */}
      <Section grid>
        <div className="split">
          <div className="reveal">
            <Eyebrow>智能交互</Eyebrow>
            <h2 className="h-section" style={{ marginTop: 18 }}>
              像聊天一样<br />
              <span className="text-gradient">把活儿交给 AI</span>
            </h2>
            <p className="lead" style={{ marginTop: 18 }}>
              用最自然的方式描述需求，AI 即时理解并产出可用结果。
              支持追问、改写、扩写与多版本对比，越用越懂你。
            </p>
            <ul style={{ listStyle: "none", padding: 0, margin: "28px 0 0" }}>
              <CheckItem>大白话交互，无需学习复杂指令</CheckItem>
              <CheckItem>一次生成多版本，自由对比与切换</CheckItem>
              <CheckItem>可沉淀为团队模板，持续复用</CheckItem>
            </ul>
            <div style={{ marginTop: 30 }}>
              <PrimaryButton href="/tools">探索全部工具</PrimaryButton>
            </div>
          </div>
          <div className="reveal reveal-2">
            <DashboardMock />
          </div>
        </div>
      </Section>

      {/* ============ 产品预览 ============ */}
      <Section>
        <SectionHeading
          eyebrow="产品预览"
          title={<>专为「看一眼就会用」<span className="text-gradient">而设计</span></>}
          subtitle="清爽的界面，智能的引导，让第一次使用 AI 的人也能立刻上手。"
        />
        <IllustrationSlot
          label="产品界面主视觉插图"
          ratio="16 / 8"
          imageSrc="/images/product-interface-hero.png"
          imageAlt="HELLO GPT AI 深色产品界面预览，展示聊天助手、内容生成卡片、数据看板和自动化流程节点"
        />
      </Section>

      {/* ============ 解决方案 ============ */}
      <Section grid>
        <SectionHeading
          eyebrow="解决方案"
          title={<>不同角色，<span className="text-gradient">都有专属玩法</span></>}
          subtitle="无论你是个人创作者还是企业团队，都能找到贴合自己的 AI 提效方式。"
        />
        <div className="grid-2">
          {audiences.map((a) => (
            <GlassCard key={a.tag}>
              <div style={{ display: "flex", gap: 18 }}>
                <span
                  className="gradient-ring"
                  style={{ width: 50, height: 50, borderRadius: 14, display: "grid", placeItems: "center", flexShrink: 0 }}
                >
                  <span className="text-gradient">
                    <Icon name={a.icon} size={22} />
                  </span>
                </span>
                <div>
                  <div style={{ fontSize: 12, letterSpacing: "0.1em", color: "var(--text-dim)" }}>
                    {a.tag}
                  </div>
                  <h3 style={{ fontSize: 19, fontWeight: 700, marginTop: 4 }}>{a.title}</h3>
                  <p style={{ color: "var(--text-muted)", marginTop: 10, fontSize: 15 }}>{a.desc}</p>
                </div>
              </div>
            </GlassCard>
          ))}
        </div>
        <div style={{ textAlign: "center", marginTop: 40 }}>
          <GhostButton href="/solutions">查看完整解决方案</GhostButton>
        </div>
      </Section>

      {/* ============ 如何使用 ============ */}
      <Section>
        <SectionHeading
          eyebrow="如何使用"
          title={<>三步，<span className="text-gradient">从想法到成果</span></>}
          subtitle="没有学习曲线。注册即用，几分钟完成你的第一个 AI 任务。"
        />
        <div className="grid-3">
          {steps.map((s) => (
            <GlassCard key={s.n}>
              <div className="text-gradient" style={{ fontSize: 40, fontWeight: 800 }}>
                {s.n}
              </div>
              <h3 style={{ fontSize: 19, fontWeight: 700, marginTop: 10 }}>{s.t}</h3>
              <p style={{ color: "var(--text-muted)", marginTop: 10, fontSize: 15 }}>{s.d}</p>
            </GlassCard>
          ))}
        </div>
      </Section>

      {/* ============ 核心卖点 ============ */}
      <Section grid>
        <SectionHeading
          eyebrow="为什么选择我们"
          title={<>把 AI 变成<span className="text-gradient">人人可用的超能力</span></>}
          subtitle="我们替你处理掉所有复杂，只留下简单、好用与结果。"
        />
        <div className="grid-3">
          {reasons.map((r) => (
            <FeatureCard key={r.t} icon={r.icon} title={r.t} desc={r.d} />
          ))}
        </div>
      </Section>

      {/* ============ 数据成效 ============ */}
      <Section>
        <div className="glass" style={{ padding: "44px 32px" }}>
          <div className="grid-4" style={{ textAlign: "center", gap: 28 }}>
            <Stat value="10x" label="内容产出速度" />
            <Stat value="80%" label="重复工作减少" />
            <Stat value="60%" label="工具与外包成本下降" />
            <Stat value="7×24" label="不间断智能响应" />
          </div>
        </div>
      </Section>

      {/* ============ 用户评价 ============ */}
      <Section grid>
        <SectionHeading
          eyebrow="用户怎么说"
          title={<>真实用户，<span className="text-gradient">真实提效</span></>}
        />
        <div className="grid-3">
          {testimonials.map((t) => (
            <GlassCard key={t.name}>
              <div style={{ display: "flex", gap: 4, color: "var(--violet)" }}>
                {Array.from({ length: 5 }).map((_, i) => (
                  <Icon key={i} name="star" size={16} />
                ))}
              </div>
              <p style={{ marginTop: 16, fontSize: 15.5, lineHeight: 1.8 }}>
                “{t.text}”
              </p>
              <div style={{ marginTop: 18, fontSize: 14 }}>
                <strong>{t.name}</strong>
                <span style={{ color: "var(--text-dim)" }}> · {t.role}</span>
              </div>
            </GlassCard>
          ))}
        </div>
      </Section>

      {/* ============ 价格预览 ============ */}
      <Section>
        <SectionHeading
          eyebrow="价格"
          title={<>从免费开始，<span className="text-gradient">按需升级</span></>}
          subtitle="个人永久免费，专业版解锁全部能力，企业版按需定制。透明定价，随时取消。"
        />
        <div className="grid-3">
          {[
            { name: "免费版", price: "¥0", note: "适合个人尝鲜", cta: "免费开始" },
            { name: "专业版", price: "¥59", note: "适合高频创作者与团队", cta: "立即升级", hot: true },
            { name: "企业版", price: "定制", note: "适合规模化团队", cta: "联系我们" },
          ].map((p) => (
            <GlassCard
              key={p.name}
              style={p.hot ? { borderColor: "var(--violet)", boxShadow: "var(--glow-violet)" } : undefined}
            >
              {p.hot && (
                <span className="pill" style={{ marginBottom: 14 }}>
                  <span className="pill-dot" /> 最受欢迎
                </span>
              )}
              <div style={{ fontSize: 15, color: "var(--text-muted)" }}>{p.name}</div>
              <div style={{ fontSize: 38, fontWeight: 800, marginTop: 8 }}>
                {p.price}
                {p.price !== "定制" && (
                  <span style={{ fontSize: 14, color: "var(--text-dim)", fontWeight: 400 }}> /月</span>
                )}
              </div>
              <p style={{ color: "var(--text-dim)", fontSize: 14, marginTop: 8 }}>{p.note}</p>
              <Link
                href="/pricing"
                className={p.hot ? "btn btn-primary" : "btn btn-ghost"}
                style={{ width: "100%", marginTop: 22 }}
              >
                {p.cta}
              </Link>
            </GlassCard>
          ))}
        </div>
        <div style={{ textAlign: "center", marginTop: 36 }}>
          <GhostButton href="/pricing">查看完整价格与功能对比</GhostButton>
        </div>
      </Section>

      {/* ============ FAQ ============ */}
      <Section grid>
        <SectionHeading eyebrow="常见问题" title={<>还有疑问？<span className="text-gradient">先看这里</span></>} />
        <div style={{ maxWidth: 820, margin: "0 auto", display: "grid", gap: 16 }}>
          {faqs.map((f) => (
            <GlassCard key={f.q} hover={false}>
              <div style={{ display: "flex", gap: 12 }}>
                <span className="text-gradient" style={{ fontWeight: 800 }}>Q</span>
                <strong style={{ fontSize: 16 }}>{f.q}</strong>
              </div>
              <p style={{ color: "var(--text-muted)", marginTop: 12, fontSize: 15, paddingLeft: 26 }}>
                {f.a}
              </p>
            </GlassCard>
          ))}
        </div>
      </Section>

      {/* ============ 最终 CTA ============ */}
      <Section>
        <div
          className="glass"
          style={{ padding: "clamp(40px,7vw,84px)", textAlign: "center", position: "relative" }}
        >
          <GlowField />
          <div style={{ position: "relative", zIndex: 1, maxWidth: 680, margin: "0 auto" }}>
            <Eyebrow>现在就开始</Eyebrow>
            <h2 className="h-section" style={{ marginTop: 18 }}>
              让 AI 从今天起<br />
              <span className="text-gradient">帮你省下大把时间</span>
            </h2>
            <p className="lead" style={{ marginTop: 18, marginInline: "auto" }}>
              加入 50 万+ 个人与团队，几分钟即可体验 AI 带来的效率飞跃。
            </p>
            <div className="cluster" style={{ justifyContent: "center", marginTop: 32 }}>
              <PrimaryButton href="/download">免费下载</PrimaryButton>
              <GhostButton href="/solutions">预约企业演示</GhostButton>
            </div>
          </div>
        </div>
      </Section>
    </>
  );
}
