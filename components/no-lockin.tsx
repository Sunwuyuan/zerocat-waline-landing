import { Check, CreditCard } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

export function NoLockin() {
  return (
    <section
      className="relative py-20 sm:py-28"
      aria-labelledby="no-lockin-heading"
    >
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-border to-transparent" />
      </div>

      <div className="relative z-10 mx-auto max-w-4xl px-6">
        <Card className="bg-card/30 backdrop-blur-sm border-border/60 p-0 gap-0 relative overflow-hidden">
          <div
            className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-bl from-primary/[0.04] to-transparent rounded-full blur-[60px] pointer-events-none"
            aria-hidden="true"
          />
          <CardContent className="relative p-10 sm:p-14">
            <div className="flex flex-col sm:flex-row gap-8 items-start">
              {/* Icon */}
              <div className="size-14 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center shrink-0">
                <CreditCard className="size-6 text-primary" strokeWidth={1.75} />
              </div>

              {/* Content */}
              <div>
                <h2
                  id="no-lockin-heading"
                  className="text-2xl sm:text-3xl font-bold tracking-tight mb-4"
                >
                  没有供应商锁定
                </h2>
                <p className="text-muted-foreground text-lg leading-relaxed mb-4">
                  你的数据完全属于你，可以随时导出评论数据。如果未来需要迁移到自建服务器，只需导出数据并导入到你自己的
                  Waline 实例中，无缝切换，不丢失任何评论。
                </p>
                <div className="flex flex-wrap gap-3">
                  {["完整数据导出", "标准 Waline 格式", "无缝迁移"].map(
                    (text) => (
                      <span
                        key={text}
                        className="inline-flex items-center gap-1.5 text-sm text-muted-foreground/80"
                      >
                        <Check className="size-3.5 text-primary" />
                        {text}
                      </span>
                    )
                  )}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
