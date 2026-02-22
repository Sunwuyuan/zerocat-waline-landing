import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export function NoLockin() {
  return (
    <section id="no-lockin" className="py-16 sm:py-24" aria-labelledby="no-lockin-heading">
      <div className="mx-auto max-w-6xl px-6">
        <Card className="border-border/70 bg-card/90">
          <CardHeader>
            <CardTitle id="no-lockin-heading" className="text-3xl font-semibold tracking-tight sm:text-4xl">
              没有供应商锁定
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm leading-7 text-muted-foreground sm:text-base">
              你的数据完全属于你，可以随时导出评论数据。如果未来需要迁移到自建服务器，只需导出数据并导入到你自己的 Waline 实例中，无缝切换，不丢失任何评论。
            </p>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
