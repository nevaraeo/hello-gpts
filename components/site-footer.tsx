import Link from "next/link";
import { Logo } from "@/components/logo";

const cols = [
  {
    title: "产品",
    items: [
      { label: "AI 写作", href: "/tools" },
      { label: "AI 营销文案", href: "/tools" },
      { label: "AI 办公助手", href: "/tools" },
      { label: "AI 智能客服", href: "/tools" },
      { label: "AI 翻译润色", href: "/tools" },
      { label: "AI 自动化流程", href: "/tools" },
    ],
  },
  {
    title: "解决方案",
    items: [
      { label: "个人创作者", href: "/solutions" },
      { label: "营销团队", href: "/solutions" },
      { label: "电商卖家", href: "/solutions" },
      { label: "企业团队", href: "/solutions" },
      { label: "AI 初学者", href: "/solutions" },
    ],
  },
  {
    title: "下载",
    items: [
      { label: "下载客户端", href: "/download" },
      { label: "Windows 版", href: "/download" },
      { label: "macOS 版", href: "/download" },
      { label: "Linux 版", href: "/download" },
      { label: "更新日志", href: "/download#changelog" },
    ],
  },
  {
    title: "资源",
    items: [
      { label: "资源中心", href: "/blog" },
      { label: "使用教程", href: "/blog" },
      { label: "提示词库", href: "/blog" },
      { label: "案例研究", href: "/blog" },
      { label: "价格方案", href: "/pricing" },
    ],
  },
  {
    title: "公司",
    items: [
      { label: "关于我们", href: "/about" },
      { label: "联系我们", href: "/about" },
      { label: "加入我们", href: "/about" },
      { label: "隐私政策", href: "/about" },
      { label: "服务条款", href: "/about" },
    ],
  },
];

export function SiteFooter() {
  return (
    <footer
      style={{
        borderTop: "1px solid var(--border)",
        background: "rgba(8,8,18,0.6)",
        paddingBlock: 64,
      }}
    >
      <div className="container-x">
        <div
          style={{
            display: "grid",
            gap: 48,
            gridTemplateColumns: "1.5fr repeat(5, 1fr)",
          }}
          className="footer-grid"
        >
          <div>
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
              <span style={{ fontWeight: 800 }}>
                HELLO <span className="text-gradient">GPT AI</span>
              </span>
            </Link>
            <p
              style={{
                color: "var(--text-muted)",
                marginTop: 18,
                fontSize: 14,
                maxWidth: 280,
              }}
            >
              让每个人都能轻松用上 AI。无需技术背景，几分钟上手，全面提升你的
              工作效率与创造力。
            </p>
            <div
              className="pill"
              style={{ marginTop: 20, display: "inline-flex" }}
            >
              <span className="pill-dot" />
              系统运行正常
            </div>
          </div>

          {cols.map((c) => (
            <div key={c.title}>
              <div
                style={{
                  fontSize: 13,
                  fontWeight: 700,
                  letterSpacing: "0.08em",
                  marginBottom: 18,
                }}
              >
                {c.title}
              </div>
              <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
                {c.items.map((it) => (
                  <li key={it.label} style={{ marginBottom: 12 }}>
                    <Link
                      href={it.href}
                      style={{
                        color: "var(--text-muted)",
                        textDecoration: "none",
                        fontSize: 14,
                      }}
                    >
                      {it.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="divider-line" style={{ marginBlock: 40 }} />

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: 14,
            color: "var(--text-dim)",
            fontSize: 13,
          }}
        >
          <span>© 2026 HELLO GPT AI. 保留所有权利。</span>
          <span>让 AI 成为每个人的超能力 ✦ 中国 · 全球</span>
        </div>
      </div>

      <style>{`
        @media (max-width: 860px) {
          .footer-grid { grid-template-columns: 1fr 1fr !important; }
        }
        @media (max-width: 520px) {
          .footer-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </footer>
  );
}
