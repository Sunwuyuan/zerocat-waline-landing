import { X, CheckCircle, Check } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const selfDeploy = [
  "需要购买和维护云服务器",
  "需要配置数据库（MySQL / PostgreSQL / MongoDB）",
  "需要处理 HTTPS 证书和域名解析",
  "需要手动更新 Waline 版本",
  "服务宕机需要自行排查恢复",
];

const hosted = [
  "无需服务器，创建空间即获得后端地址",
  "数据库由平台维护，自动备份",
  "内置 HTTPS，开箱即用",
  "平台统一升级，始终使用最新版本",
  "免费使用，零运维成本",
];

export function Comparison() {
  return (
    <section
      id="comparison"
      className="relative py-28 sm:py-36 overflow-hidden"
      aria-labelledby="comparison-heading"
    >
      <div className="relative z-10 mx-auto max-w-6xl px-6">
        {/* Section Header */}
        <div className="text-center mb-20">
          <span className="inline-block text-sm font-medium text-primary tracking-wide uppercase mb-4">
            为什么选择托管
          </span>
          <h2
            id="comparison-heading"
            className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight mb-6"
          >
            告别繁琐的自部署流程
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto leading-relaxed">
            自建 Waline 后端需要服务器、数据库、域名配置和持续维护。
            <br className="hidden sm:block" />
            使用托管服务，这些全部由平台承担，你只需关注内容本身。
          </p>
        </div>

        {/* Comparison Grid */}
        <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
          {/* Self Deploy */}
          <Card className="bg-card/40 backdrop-blur-sm border-border/60 p-0 gap-0">
            <CardHeader className="p-8 pb-0 lg:p-10 lg:pb-0">
              <div className="flex items-center gap-3">
                <div className="size-10 rounded-xl bg-red-500/10 border border-red-500/20 flex items-center justify-center">
                  <X className="size-[18px] text-red-500 dark:text-red-400" />
                </div>
                <div>
                  <CardTitle className="text-lg">自行部署</CardTitle>
                  <CardDescription>需要投入大量精力</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent className="p-8 pt-6 lg:p-10 lg:pt-6">
              <ul className="space-y-5" role="list">
                {selfDeploy.map((text) => (
                  <li key={text} className="flex items-start gap-3.5">
                    <div className="mt-0.5 size-5 rounded-full bg-red-500/10 flex items-center justify-center shrink-0">
                      <X className="size-2.5 text-red-500/80 dark:text-red-400/80" />
                    </div>
                    <span className="text-muted-foreground text-[0.938rem] leading-relaxed">
                      {text}
                    </span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>

          {/* Hosted */}
          <Card className="bg-card/60 backdrop-blur-sm border-primary/20 shadow-lg shadow-primary/[0.03] p-0 gap-0 relative overflow-hidden">
            <div className="absolute -top-px left-8 right-8 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent" />
            <CardHeader className="p-8 pb-0 lg:p-10 lg:pb-0">
              <div className="flex items-center gap-3">
                <div className="size-10 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center">
                  <CheckCircle className="size-[18px] text-primary" />
                </div>
                <div>
                  <CardTitle className="text-lg">平台托管</CardTitle>
                  <CardDescription className="text-primary/80">推荐方案</CardDescription>
                </div>
                <Badge className="ml-auto bg-primary/10 text-primary border-primary/20 hover:bg-primary/10">
                  推荐
                </Badge>
              </div>
            </CardHeader>
            <CardContent className="p-8 pt-6 lg:p-10 lg:pt-6">
              <ul className="space-y-5" role="list">
                {hosted.map((text) => (
                  <li key={text} className="flex items-start gap-3.5">
                    <div className="mt-0.5 size-5 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                      <Check className="size-2.5 text-primary" />
                    </div>
                    <span className="text-foreground/90 text-[0.938rem] leading-relaxed">
                      {text}
                    </span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
