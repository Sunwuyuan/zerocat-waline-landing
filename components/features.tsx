import {
  Cloud,
  ShieldCheck,
  ScanLine,
  Bell,
  Users,
  Layers,
  type LucideIcon,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

interface Feature {
  title: string;
  description: string;
  icon: LucideIcon;
  accent: string;
}

const features: Feature[] = [
  {
    title: "托管后端",
    description:
      "每个评论空间对应一个独立的 Waline 后端实例，提供标准 serverURL，直接用于客户端配置。",
    icon: Cloud,
    accent: "emerald",
  },
  {
    title: "评论审核",
    description:
      "内置评论审核面板，支持按状态筛选、关键词搜索，快速处理待审核和垃圾评论。",
    icon: ShieldCheck,
    accent: "sky",
  },
  {
    title: "反垃圾 & 验证码",
    description:
      "集成 Akismet 反垃圾检测，支持 Cloudflare Turnstile 和 Google reCAPTCHA 人机验证。",
    icon: ScanLine,
    accent: "violet",
  },
  {
    title: "多渠道通知",
    description:
      "新评论推送至邮件、微信、Telegram、Discord、飞书等，灵活配置通知策略。",
    icon: Bell,
    accent: "amber",
  },
  {
    title: "用户与权限",
    description:
      "管理员、审核员、访客、封禁用户等角色体系，通过平台账号统一登录管理。",
    icon: Users,
    accent: "rose",
  },
  {
    title: "多空间隔离",
    description:
      "为不同站点创建独立空间，每个空间拥有独立配置、域名绑定和用户数据。",
    icon: Layers,
    accent: "teal",
  },
];

const accentMap: Record<
  string,
  { bg: string; border: string; text: string }
> = {
  emerald: {
    bg: "bg-emerald-500/10",
    border: "border-emerald-500/20",
    text: "text-emerald-600 dark:text-emerald-400",
  },
  sky: {
    bg: "bg-sky-500/10",
    border: "border-sky-500/20",
    text: "text-sky-600 dark:text-sky-400",
  },
  violet: {
    bg: "bg-violet-500/10",
    border: "border-violet-500/20",
    text: "text-violet-600 dark:text-violet-400",
  },
  amber: {
    bg: "bg-amber-500/10",
    border: "border-amber-500/20",
    text: "text-amber-600 dark:text-amber-400",
  },
  rose: {
    bg: "bg-rose-500/10",
    border: "border-rose-500/20",
    text: "text-rose-600 dark:text-rose-400",
  },
  teal: {
    bg: "bg-teal-500/10",
    border: "border-teal-500/20",
    text: "text-teal-600 dark:text-teal-400",
  },
};

export function Features() {
  return (
    <section
      id="features"
      className="relative py-28 sm:py-36"
      aria-labelledby="features-heading"
    >
      <div className="relative z-10 mx-auto max-w-6xl px-6">
        {/* Section Header */}
        <div className="text-center mb-20">
          <span className="inline-block text-sm font-medium text-primary tracking-wide uppercase mb-4">
            托管服务包含
          </span>
          <h2
            id="features-heading"
            className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight mb-6"
          >
            开箱即用的完整后端
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto leading-relaxed">
            创建空间即获得全部功能，无需额外配置。
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {features.map((feature) => {
            const a = accentMap[feature.accent];
            const Icon = feature.icon;
            return (
              <Card
                key={feature.title}
                className="group bg-card/30 backdrop-blur-sm border-border/50 hover:border-border hover:bg-card/60 transition-all duration-500 p-0 gap-0"
              >
                <CardContent className="p-7 lg:p-8">
                  <div
                    className={`size-11 rounded-xl ${a.bg} border ${a.border} flex items-center justify-center mb-5`}
                  >
                    <Icon className={`size-5 ${a.text}`} strokeWidth={1.75} />
                  </div>
                  <h3 className="font-semibold text-lg mb-2.5">
                    {feature.title}
                  </h3>
                  <p className="text-muted-foreground text-[0.938rem] leading-relaxed">
                    {feature.description}
                  </p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
