import type { ComponentType } from "react";
import {
  LuSparkles,
  LuPenLine,
  LuMegaphone,
  LuBriefcase,
  LuMessageSquare,
  LuLanguages,
  LuWorkflow,
  LuBuilding2,
  LuCheck,
  LuArrowRight,
  LuZap,
  LuShieldCheck,
  LuUsers,
  LuClock,
  LuTrendingUp,
  LuGlobe,
  LuPlay,
  LuStar,
  LuMenu,
  LuX,
  LuPlug,
  LuRocket,
  LuBrain,
  LuFileText,
  LuSearch,
  LuDownload,
  LuRefreshCw,
  LuPower,
  LuLock,
} from "react-icons/lu";
import { FaWindows, FaApple, FaLinux } from "react-icons/fa6";

type IconName =
  | "spark" | "write" | "megaphone" | "briefcase" | "chat" | "translate"
  | "workflow" | "building" | "check" | "arrow" | "bolt" | "shield"
  | "users" | "clock" | "chart" | "globe" | "play" | "star"
  | "menu" | "close" | "plug" | "rocket" | "brain" | "doc" | "search"
  | "download" | "windows" | "apple" | "monitor" | "refresh" | "power" | "lock";

type IconCmp = ComponentType<{ size?: number; className?: string; title?: string }>;

/**
 * 真实图标库映射（不再手绘）：
 *  · UI 图标 → Lucide（react-icons/lu）
 *  · 操作系统品牌 → Font Awesome 6 Brands（react-icons/fa6）
 * 保持 <Icon name=.. /> 的统一 API，全站所有图标自动升级。
 */
const map: Record<IconName, IconCmp> = {
  spark: LuSparkles,
  write: LuPenLine,
  megaphone: LuMegaphone,
  briefcase: LuBriefcase,
  chat: LuMessageSquare,
  translate: LuLanguages,
  workflow: LuWorkflow,
  building: LuBuilding2,
  check: LuCheck,
  arrow: LuArrowRight,
  bolt: LuZap,
  shield: LuShieldCheck,
  users: LuUsers,
  clock: LuClock,
  chart: LuTrendingUp,
  globe: LuGlobe,
  play: LuPlay,
  star: LuStar,
  menu: LuMenu,
  close: LuX,
  plug: LuPlug,
  rocket: LuRocket,
  brain: LuBrain,
  doc: LuFileText,
  search: LuSearch,
  download: LuDownload,
  windows: FaWindows,
  apple: FaApple,
  monitor: FaLinux,
  refresh: LuRefreshCw,
  power: LuPower,
  lock: LuLock,
};

export function Icon({
  name,
  size = 22,
  className,
}: {
  name: IconName;
  size?: number;
  className?: string;
}) {
  const Cmp = map[name];
  return <Cmp size={size} className={className} aria-hidden="true" />;
}

export type { IconName };
