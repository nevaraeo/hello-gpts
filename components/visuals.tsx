import { Icon } from "@/components/icons";

/* ---------- AI 聊天界面 Mockup ---------- */
export function ChatMock() {
  return (
    <div className="glass" style={{ padding: 0, overflow: "hidden" }}>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 8,
          padding: "14px 18px",
          borderBottom: "1px solid var(--border)",
        }}
      >
        <span style={{ display: "flex", gap: 6 }}>
          {["#ff5f57", "#febc2e", "#28c840"].map((c) => (
            <span
              key={c}
              style={{
                width: 11,
                height: 11,
                borderRadius: 999,
                background: c,
                opacity: 0.85,
              }}
            />
          ))}
        </span>
        <span
          style={{
            marginLeft: 10,
            fontSize: 13,
            color: "var(--text-dim)",
          }}
        >
          HELLO GPT AI · 智能助手
        </span>
        <span
          className="pill"
          style={{ marginLeft: "auto", padding: "4px 12px", fontSize: 12 }}
        >
          <span className="pill-dot" />
          在线
        </span>
      </div>

      <div style={{ padding: 22, display: "grid", gap: 16 }}>
        <Bubble role="user">帮我写一条小红书爆款文案，主题是夏季防晒，语气活泼。</Bubble>
        <Bubble role="ai">
          <strong className="text-gradient">☀️ 夏天不防晒，秋天徒伤悲！</strong>
          <br />
          姐妹们，紫外线可不会因为你忙就放过你～这支防晒油皮亲测不闷痘，
          上脸像「隐形盔甲」，通勤、海边、爬山全场景拿捏 ✦
          <br />
          <span style={{ color: "var(--text-dim)", fontSize: 13 }}>
            #防晒攻略 #夏日必备 #油皮亲测 — 已生成 3 个版本，点击切换 →
          </span>
        </Bubble>
        <div
          className="cursor-blink"
          style={{ color: "var(--text-dim)", fontSize: 13 }}
        >
          AI 正在生成更多变体
        </div>
      </div>

      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 10,
          padding: 16,
          borderTop: "1px solid var(--border)",
        }}
      >
        <div
          style={{
            flex: 1,
            background: "rgba(255,255,255,0.04)",
            border: "1px solid var(--border)",
            borderRadius: 999,
            padding: "11px 18px",
            color: "var(--text-dim)",
            fontSize: 14,
          }}
        >
          输入你的需求，或选择一个模板…
        </div>
        <span
          className="btn btn-primary"
          style={{ padding: 12, borderRadius: 999 }}
        >
          <Icon name="arrow" size={18} />
        </span>
      </div>
    </div>
  );
}

function Bubble({
  role,
  children,
}: {
  role: "user" | "ai";
  children: React.ReactNode;
}) {
  const isAI = role === "ai";
  return (
    <div
      style={{
        display: "flex",
        gap: 12,
        flexDirection: isAI ? "row" : "row-reverse",
      }}
    >
      <span
        className={isAI ? "gradient-ring" : ""}
        style={{
          width: 32,
          height: 32,
          borderRadius: 10,
          display: "grid",
          placeItems: "center",
          flexShrink: 0,
          background: isAI ? undefined : "var(--surface-2)",
          border: isAI ? undefined : "1px solid var(--border)",
        }}
      >
        <span className={isAI ? "text-gradient" : ""}>
          <Icon name={isAI ? "spark" : "users"} size={16} />
        </span>
      </span>
      <div
        style={{
          maxWidth: "78%",
          padding: "12px 16px",
          borderRadius: 16,
          fontSize: 14.5,
          lineHeight: 1.7,
          background: isAI
            ? "linear-gradient(135deg, rgba(99,102,241,0.16), rgba(168,85,247,0.12))"
            : "var(--surface-2)",
          border: "1px solid var(--border)",
          color: "var(--text)",
        }}
      >
        {children}
      </div>
    </div>
  );
}

/* ---------- 智能 Dashboard Mockup ---------- */
export function DashboardMock() {
  const metrics = [
    { label: "本月已生成内容", value: "1,284", trend: "+38%" },
    { label: "节省工时", value: "96h", trend: "+27%" },
    { label: "自动化任务", value: "342", trend: "+54%" },
  ];
  return (
    <div className="glass" style={{ padding: 24 }}>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: 22,
        }}
      >
        <div>
          <div style={{ fontSize: 13, color: "var(--text-dim)" }}>
            工作台总览
          </div>
          <div style={{ fontSize: 18, fontWeight: 700 }}>效率仪表盘</div>
        </div>
        <span className="pill" style={{ fontSize: 12 }}>
          <span className="pill-dot" />
          实时同步
        </span>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3,1fr)",
          gap: 14,
          marginBottom: 20,
        }}
      >
        {metrics.map((m) => (
          <div
            key={m.label}
            style={{
              background: "rgba(255,255,255,0.03)",
              border: "1px solid var(--border)",
              borderRadius: 14,
              padding: 16,
            }}
          >
            <div style={{ fontSize: 12, color: "var(--text-dim)" }}>
              {m.label}
            </div>
            <div
              className="text-gradient"
              style={{ fontSize: 24, fontWeight: 800, marginTop: 6 }}
            >
              {m.value}
            </div>
            <div style={{ fontSize: 12, color: "var(--cyan)", marginTop: 2 }}>
              ▲ {m.trend}
            </div>
          </div>
        ))}
      </div>

      <div
        style={{
          background: "rgba(255,255,255,0.03)",
          border: "1px solid var(--border)",
          borderRadius: 14,
          padding: 18,
        }}
      >
        <div
          style={{
            fontSize: 13,
            color: "var(--text-dim)",
            marginBottom: 14,
          }}
        >
          内容产出趋势（近 7 天）
        </div>
        <div
          style={{
            display: "flex",
            alignItems: "flex-end",
            gap: 10,
            height: 96,
          }}
        >
          {[42, 58, 50, 74, 66, 88, 100].map((h, i) => (
            <div
              key={i}
              style={{
                flex: 1,
                height: `${h}%`,
                borderRadius: 8,
                background:
                  "linear-gradient(180deg, var(--violet), var(--indigo))",
                opacity: 0.35 + (h / 100) * 0.65,
              }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
