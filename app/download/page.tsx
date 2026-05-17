import type { Metadata } from "next";
import {
  Section,
  SectionHeading,
  Eyebrow,
  GlassCard,
  FeatureCard,
  PrimaryButton,
  GhostButton,
  IllustrationSlot,
  GlowField,
  CheckItem,
} from "@/components/ui";
import { DownloadCTA } from "@/components/download-cta";
import { Icon, type IconName } from "@/components/icons";

export const metadata: Metadata = {
  title: { absolute: "Hello Gpt桌面版下载 - Hello Gpt AI" },
  description:
    "免费下载 HELLO GPT AI 桌面客户端。支持 Windows 10/11、macOS（Apple 芯片与 Intel）与 Linux。全局快捷键唤起、划词翻译、本地优先更隐私，安装即用。",
  alternates: { canonical: "/download" },
};

const platforms: {
  icon: IconName;
  name: string;
  version: string;
  size: string;
  req: string;
  note?: string;
  primary?: boolean;
}[] = [
  { icon: "windows", name: "Windows", version: "v3.6.0", size: "86 MB", req: "Windows 10 / 11（64 位）", note: ".exe 安装包", primary: true },
  { icon: "apple", name: "macOS · Apple 芯片", version: "v3.6.0", size: "92 MB", req: "macOS 12 Monterey 及以上", note: ".dmg（M1/M2/M3）" },
  { icon: "apple", name: "macOS · Intel", version: "v3.6.0", size: "94 MB", req: "macOS 12 Monterey 及以上", note: ".dmg（Intel）" },
  { icon: "monitor", name: "Linux", version: "v3.6.0", size: "88 MB", req: "Ubuntu 20.04+ / 同等发行版", note: ".AppImage · .deb" },
];

const advantages: { icon: IconName; t: string; d: string }[] = [
  { icon: "bolt", t: "全局快捷键唤起", d: "任意软件中一键呼出 AI，不用切窗口、不用打开浏览器。" },
  { icon: "translate", t: "划词 / 截图即用", d: "选中文字或截图即可翻译、改写、解释，融入日常操作流。" },
  { icon: "lock", t: "本地优先更隐私", d: "草稿与历史本地加密保存，敏感内容更可控、更安心。" },
  { icon: "plug", t: "系统级集成", d: "右键菜单、托盘常驻、开机自启，让 AI 随手可达。" },
  { icon: "clock", t: "离线草稿能力", d: "断网也能撰写与整理，联网后自动同步与续算。" },
  { icon: "refresh", t: "自动静默更新", d: "新功能与模型在后台自动更新，始终用上最新版本。" },
];

const steps = [
  { n: "01", t: "下载安装包", d: "选择你的系统版本，点击下载，文件很小、几秒完成。" },
  { n: "02", t: "一路下一步安装", d: "Windows 双击 .exe，macOS 拖入应用程序，无需任何配置。" },
  { n: "03", t: "登录即用", d: "用邮箱登录，免费额度立即可用，几分钟跑通第一个任务。" },
];

const changelog = [
  "全新桌面工作台与多窗口支持",
  "新增「划词改写」与「截图问答」",
  "AI 自动化流程支持本地定时触发",
  "启动速度提升 40%，内存占用下降 30%",
];

const faqs = [
  { q: "下载和使用要付费吗？", a: "客户端免费下载，注册即享永久免费额度；需要更高频或团队能力时再升级专业版 / 企业版。" },
  { q: "安装包安全吗？", a: "所有安装包均经过官方代码签名，建议仅从本页面或官网下载，避免第三方渠道。" },
  { q: "支持自动更新吗？", a: "支持。客户端会在后台静默检查并安装更新，你也可在「设置 → 关于」手动检查。" },
  { q: "可以离线使用吗？", a: "撰写、整理、查看历史等可离线进行；AI 生成类能力需联网，断网时会自动排队，联网后继续。" },
  { q: "旧系统 / 32 位能装吗？", a: "桌面版仅支持 64 位系统；如系统过旧，可先使用网页版体验核心能力。" },
];

export default function DownloadPage() {
  return (
    <>
      {/* Hero */}
      <section className="section grid-bg" style={{ paddingTop: 84, overflow: "hidden" }}>
        <GlowField />
        <div className="container-x" style={{ textAlign: "center", position: "relative", zIndex: 1, maxWidth: 860, marginInline: "auto" }}>
          <span className="pill"><span className="pill-dot" />桌面客户端 · Windows / macOS / Linux</span>
          <h1 className="h-display" style={{ marginTop: 22 }}>
            把 AI <span className="text-gradient">装进你的电脑</span>
          </h1>
          <p className="lead" style={{ marginTop: 20, marginInline: "auto" }}>
            HELLO GPT AI 桌面版常驻系统、全局唤起、本地更隐私。无需技术背景，
            下载即用，让 AI 真正融入你每天的工作流。
          </p>
          <div style={{ marginTop: 34 }}>
            <DownloadCTA />
          </div>
          <div
            className="cluster"
            style={{ justifyContent: "center", marginTop: 30, gap: 28, color: "var(--text-dim)", fontSize: 13 }}
          >
            <span>✓ 永久免费额度</span>
            <span>✓ 官方签名安全</span>
            <span>✓ 自动更新</span>
          </div>
        </div>
      </section>

      {/* Platform grid */}
      <Section id="platforms">
        <SectionHeading
          eyebrow="选择你的系统"
          title={<>支持<span className="text-gradient">全平台桌面端</span></>}
          subtitle="同一账号，多端同步。选择对应版本下载即可，安装包均经官方代码签名。"
        />
        <div className="grid-4">
          {platforms.map((p) => (
            <GlassCard
              key={p.name}
              style={p.primary ? { borderColor: "var(--violet)", boxShadow: "var(--glow-violet)" } : undefined}
            >
              <div
                className="gradient-ring"
                style={{ width: 52, height: 52, borderRadius: 14, display: "grid", placeItems: "center", marginBottom: 18 }}
              >
                <span className="text-gradient"><Icon name={p.icon} size={24} /></span>
              </div>
              <h3 style={{ fontSize: 17, fontWeight: 700 }}>{p.name}</h3>
              <div style={{ color: "var(--text-dim)", fontSize: 13, marginTop: 8, lineHeight: 1.7 }}>
                {p.version} · {p.size}
                <br />
                {p.req}
                <br />
                {p.note}
              </div>
              <a
                href="#platforms"
                className={p.primary ? "btn btn-primary" : "btn btn-ghost"}
                style={{ width: "100%", marginTop: 20, padding: "11px 18px", fontSize: 14 }}
              >
                <Icon name="download" size={16} /> 下载
              </a>
            </GlassCard>
          ))}
        </div>
        <p style={{ textAlign: "center", color: "var(--text-dim)", marginTop: 22, fontSize: 13 }}>
          需要旧版本？查看 <a href="#changelog" style={{ color: "var(--text-muted)" }}>历史版本与更新日志</a> · 或先用
          <a href="/tools" style={{ color: "var(--text-muted)" }}> 网页版 </a>体验
        </p>
      </Section>

      {/* Why desktop */}
      <Section grid>
        <SectionHeading
          eyebrow="为什么用桌面版"
          title={<>比网页版<span className="text-gradient">更快、更贴手</span></>}
          subtitle="桌面版把 AI 从「一个网站」变成「系统的一部分」，随手可达。"
        />
        <div className="grid-3">
          {advantages.map((a) => (
            <FeatureCard key={a.t} icon={a.icon} title={a.t} desc={a.d} />
          ))}
        </div>
      </Section>

      {/* Install steps */}
      <Section>
        <SectionHeading
          eyebrow="如何安装"
          title={<>三步，<span className="text-gradient">两分钟装好</span></>}
        />
        <div className="grid-3">
          {steps.map((s) => (
            <GlassCard key={s.n}>
              <div className="text-gradient" style={{ fontSize: 40, fontWeight: 800 }}>{s.n}</div>
              <h3 style={{ fontSize: 19, fontWeight: 700, marginTop: 10 }}>{s.t}</h3>
              <p style={{ color: "var(--text-muted)", marginTop: 10, fontSize: 15 }}>{s.d}</p>
            </GlassCard>
          ))}
        </div>
      </Section>

      {/* Screenshot slot */}
      <Section>
        <SectionHeading
          eyebrow="客户端预览"
          title={<>桌面版界面<span className="text-gradient">一览</span></>}
          subtitle="桌面端把常用 AI 能力收进一个轻量窗口，全局唤起、划词处理和历史记录都在手边。"
        />
        <IllustrationSlot
          label="桌面客户端主界面截图"
          ratio="16 / 9"
          imageSrc="/images/download-desktop-client.png"
          imageAlt="HELLO GPT AI 桌面客户端预览，展示深色窗口、侧边栏、AI 助手工作区、快捷操作面板和本地历史卡片"
        />
      </Section>

      {/* System requirements */}
      <Section grid>
        <div className="split">
          <div className="reveal">
            <Eyebrow>系统要求</Eyebrow>
            <h2 className="h-section" style={{ marginTop: 18 }}>
              对电脑要求<span className="text-gradient">很低</span>
            </h2>
            <p className="lead" style={{ marginTop: 18 }}>
              占用小、启动快。主流配置即可流畅运行，老电脑也带得动。
            </p>
            <ul style={{ listStyle: "none", padding: 0, margin: "26px 0 0" }}>
              <CheckItem>Windows 10/11 64 位 · 或 macOS 12+ · 或主流 Linux 发行版</CheckItem>
              <CheckItem>内存 4 GB 以上（建议 8 GB）</CheckItem>
              <CheckItem>磁盘可用空间 500 MB 以上</CheckItem>
              <CheckItem>联网用于 AI 生成（基础编辑可离线）</CheckItem>
            </ul>
          </div>
          <div className="reveal reveal-2">
            <GlassCard hover={false}>
              <table style={{ width: "100%", borderCollapse: "collapse" }}>
                <tbody>
                  {[
                    ["操作系统", "Win 10/11 · macOS 12+ · Linux"],
                    ["架构", "x64 · Apple Silicon"],
                    ["内存", "最低 4 GB / 推荐 8 GB"],
                    ["硬盘", "500 MB 可用空间"],
                    ["网络", "AI 能力需联网"],
                    ["语言", "简体中文 · English"],
                  ].map(([k, v]) => (
                    <tr key={k}>
                      <td style={{ padding: "12px 0", fontSize: 14, color: "var(--text-dim)", borderBottom: "1px solid var(--border)" }}>{k}</td>
                      <td style={{ padding: "12px 0", fontSize: 14, textAlign: "right", borderBottom: "1px solid var(--border)" }}>{v}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </GlassCard>
          </div>
        </div>
      </Section>

      {/* Changelog */}
      <Section id="changelog">
        <SectionHeading
          eyebrow="更新日志"
          title={<>最新版本 <span className="text-gradient">v3.6.0</span></>}
          subtitle="2026 年 5 月发布 · 本次更新带来更强的桌面集成与性能优化。"
        />
        <div style={{ maxWidth: 720, margin: "0 auto" }}>
          <GlassCard hover={false}>
            <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
              {changelog.map((c) => (
                <CheckItem key={c}>{c}</CheckItem>
              ))}
            </ul>
            <div style={{ marginTop: 22 }}>
              <GhostButton href="/blog">查看完整更新历史</GhostButton>
            </div>
          </GlassCard>
        </div>
      </Section>

      {/* FAQ */}
      <Section grid>
        <SectionHeading eyebrow="下载常见问题" title={<>关于下载与安装，<span className="text-gradient">你可能想问</span></>} />
        <div style={{ maxWidth: 820, margin: "0 auto", display: "grid", gap: 16 }}>
          {faqs.map((f) => (
            <GlassCard key={f.q} hover={false}>
              <div style={{ display: "flex", gap: 12 }}>
                <span className="text-gradient" style={{ fontWeight: 800 }}>Q</span>
                <strong style={{ fontSize: 16 }}>{f.q}</strong>
              </div>
              <p style={{ color: "var(--text-muted)", marginTop: 12, fontSize: 15, paddingLeft: 26 }}>{f.a}</p>
            </GlassCard>
          ))}
        </div>
      </Section>

      {/* CTA */}
      <Section>
        <div className="glass" style={{ padding: "clamp(40px,7vw,72px)", textAlign: "center", position: "relative" }}>
          <GlowField />
          <div style={{ position: "relative", zIndex: 1, maxWidth: 620, margin: "0 auto" }}>
            <h2 className="h-section">现在就把 AI 请进你的电脑</h2>
            <p className="lead" style={{ marginTop: 16, marginInline: "auto" }}>
              免费下载，几分钟安装完成，立即开始你的第一个 AI 任务。
            </p>
            <div style={{ marginTop: 30 }}>
              <PrimaryButton href="#platforms">立即免费下载</PrimaryButton>
            </div>
          </div>
        </div>
      </Section>
    </>
  );
}
