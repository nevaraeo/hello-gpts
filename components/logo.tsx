/**
 * HELLO GPT AI 品牌标识（矢量重绘）
 * 线稿风格：双层断环 + 八瓣花蕊 + 中心菱形结。
 * 颜色继承父级 color（currentColor）——
 *  · 站内（深色背景）：白色
 *  · 网站图标 favicon：品牌紫（见 app/icon.svg）
 * 仅作为「品牌 logo 标识」使用，不影响菜单/UI 图标。
 */
export function Logo({
  size = 34,
  className,
}: {
  size?: number;
  className?: string;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      stroke="currentColor"
      strokeWidth={3}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      {/* 外环（断环） */}
      <circle cx="50" cy="50" r="45.5" pathLength={100} strokeDasharray="46 4 46 4" transform="rotate(-14 50 50)" />
      {/* 内环（断环，错位） */}
      <circle cx="50" cy="50" r="38.5" pathLength={100} strokeDasharray="44 6 44 6" transform="rotate(30 50 50)" />
      {/* 八瓣花蕊 */}
      {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => (
        <path
          key={a}
          transform={`rotate(${a} 50 50)`}
          d="M50 47 C45 41 42 32 46 24 A6.5 6.5 0 0 1 54 24 C58 32 55 41 50 47 Z"
        />
      ))}
      {/* 中心菱形结 */}
      <path d="M50 40 L60 50 L50 60 L40 50 Z" />
      <path d="M50 46 L54 50 L50 54 L46 50 Z" />
    </svg>
  );
}
