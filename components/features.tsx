import {
  Bell,
  Cloud,
  Layers,
  ScanLine,
  ShieldCheck,
  Users,
  type LucideIcon,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface Feature {
  title: string;
  description: string;
  icon: LucideIcon;
}

const features: Feature[] = [
  {
    title: "托管后端",
    description:
      "每个评论空间对应一个独立的 Waline 后端实例，提供标准 serverURL，直接用于客户端配置。",
    icon: Cloud,
  },
  {
    title: "评论审核",
    description:
      "内置评论审核面板，支持按状态筛选、关键词搜索，快速处理待审核和垃圾评论。",
    icon: ShieldCheck,
  },
  {
    title: "反垃圾 & 验证码",
    description:
      "集成 Akismet 反垃圾检测，支持 Cloudflare Turnstile 和 Google reCAPTCHA 人机验证。",
    icon: ScanLine,
  },
  {
    title: "多渠道通知",
    description:
      "新评论推送至邮件、微信、Telegram、Discord、飞书等，灵活配置通知策略。",
    icon: Bell,
  },
  {
    title: "用户与权限",
    description:
      "管理员、审核员、访客、封禁用户等角色体系，通过平台账号统一登录管理。",
    icon: Users,
  },
  {
    title: "多空间隔离",
    description:
      "为不同站点创建独立空间，每个空间拥有独立配置、域名绑定和用户数据。",
    icon: Layers,
  },
];

export function Features() {
  return (
    <section id="features" className="py-16 sm:py-24" aria-labelledby="features-heading">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mx-auto max-w-3xl text-center">
          <Badge variant="secondary" className="rounded-full px-3 py-1">
            托管服务包含
          </Badge>
          <h2
            id="features-heading"
            className="mt-4 text-balance text-3xl font-semibold tracking-tight sm:text-4xl"
          >
            开箱即用的完整后端
          </h2>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <Card key={feature.title} className="border-border/70 bg-card/90">
              <CardHeader className="space-y-3 pb-3">
                <div className="flex size-10 items-center justify-center rounded-lg border bg-muted/40">
                  <feature.icon className="size-4" />
                </div>
                <CardTitle className="text-lg">{feature.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm leading-6 text-muted-foreground">{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
