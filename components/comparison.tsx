import { Check, CircleX } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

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
    <section id="comparison" className="py-16 sm:py-24" aria-labelledby="comparison-heading">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mx-auto max-w-3xl text-center">
          <Badge variant="secondary" className="rounded-full px-3 py-1">
            为什么选择托管
          </Badge>
          <h2
            id="comparison-heading"
            className="mt-4 text-balance text-3xl font-semibold tracking-tight sm:text-4xl"
          >
            告别繁琐的自部署流程
          </h2>
          <p className="mt-4 text-base leading-7 text-muted-foreground sm:text-lg">
            自建 Waline 后端需要服务器、数据库、域名配置和持续维护。使用我们的托管服务，这些全部由平台承担，你只需关注内容本身。
          </p>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-2">
          <Card className="border-border/70 bg-card/80">
            <CardHeader className="pb-0">
              <CardTitle className="text-xl">自行部署</CardTitle>
            </CardHeader>
            <CardContent className="pt-5">
              <ul className="space-y-3">
                {selfDeploy.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm text-muted-foreground sm:text-base">
                    <span className="mt-0.5 rounded-full bg-muted p-1">
                      <CircleX className="size-3.5" />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>

          <Card className="border-border/70 bg-card/90">
            <CardHeader className="pb-0">
              <CardTitle className="text-xl">平台托管</CardTitle>
            </CardHeader>
            <CardContent className="pt-5">
              <ul className="space-y-3">
                {hosted.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm text-foreground sm:text-base">
                    <span className="mt-0.5 rounded-full bg-primary/10 p-1 text-primary">
                      <Check className="size-3.5" />
                    </span>
                    <span>{item}</span>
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
