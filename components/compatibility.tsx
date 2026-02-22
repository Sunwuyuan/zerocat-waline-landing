import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const platforms = [
  "@waline/client",
  "Vue",
  "React",
  "HTML",
  "Hexo",
  "VuePress",
  "Hugo",
  "Waline API",
];

export function Compatibility() {
  return (
    <section
      id="compatibility"
      className="py-16 sm:py-24"
      aria-labelledby="compatibility-heading"
    >
      <div className="mx-auto max-w-6xl px-6">
        <Card className="border-border/70 bg-card/90">
          <CardHeader>
            <Badge variant="secondary" className="w-fit rounded-full px-3 py-1">
              完全兼容
            </Badge>
            <CardTitle
              id="compatibility-heading"
              className="text-balance text-3xl font-semibold tracking-tight sm:text-4xl"
            >
              与 Waline 官方客户端无缝对接
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <p className="text-sm leading-7 text-muted-foreground sm:text-base">
              托管后端提供标准的 Waline Server API，你可以直接使用 @waline/client 或任何兼容 Waline 协议的客户端。已有 Waline 站点迁移过来也很简单，只需替换 serverURL 即可。
            </p>
            <div className="flex flex-wrap gap-2">
              {platforms.map((platform) => (
                <span
                  key={platform}
                  className="rounded-full border bg-muted/35 px-3 py-1 text-sm"
                >
                  {platform}
                </span>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
