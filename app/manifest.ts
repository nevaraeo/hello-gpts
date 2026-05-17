import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "HELLO GPT AI — 让每个人都能轻松用上 AI",
    short_name: "HELLO GPT AI",
    description:
      "面向个人与企业的智能 AI 服务平台：AI 写作、营销文案、办公助手、智能客服、翻译润色与自动化流程。",
    start_url: "/",
    display: "standalone",
    background_color: "#06060f",
    theme_color: "#06060f",
    lang: "zh-CN",
    categories: ["productivity", "business", "utilities"],
    icons: [
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
        purpose: "any",
      },
    ],
  };
}
