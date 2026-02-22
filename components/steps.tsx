import { ArrowRight } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const CTA_URL = "https://zerocat.dev/app/commentservice";

const steps = [
  {
    number: "01",
    title: "创建评论空间",
    description: "填写空间名称，平台自动为你分配一个 Waline 后端实例和 serverURL。",
    detail: "只需一个名称，后端即刻就绪",
  },
  {
    number: "02",
    title: "配置你的偏好",
    description: "在管理面板中设置审核模式、通知渠道、反垃圾规则等，按需开启。",
    detail: "可视化面板，灵活定制",
  },
  {
    number: "03",
    title: "嵌入你的网站",
    description: "将 serverURL 填入 @waline/client 的配置中，评论区立即生效。",
    detail: "一行配置，立即上线",
  },
];

export function Steps() {
  return (
    <section
      id="steps"
      className="relative py-28 sm:py-36 overflow-hidden"
      aria-labelledby="steps-heading"
    >
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-border to-transparent" />
      </div>

      <div className="relative z-10 mx-auto max-w-6xl px-6">
        {/* Section Header */}
        <div className="text-center mb-20">
          <span className="inline-block text-sm font-medium text-primary tracking-wide uppercase mb-4">
            使用流程
          </span>
          <h2
            id="steps-heading"
            className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight mb-6"
          >
            三步完成接入
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto leading-relaxed">
            从创建到上线，整个流程简洁明了。
          </p>
        </div>

        {/* Steps */}
        <div className="relative max-w-3xl mx-auto">
          {/* Vertical line */}
          <div
            className="absolute left-[27px] top-0 bottom-0 w-px bg-gradient-to-b from-primary/30 via-primary/10 to-transparent hidden sm:block"
            aria-hidden="true"
          />

          <div className="space-y-8 sm:space-y-12">
            {steps.map((step) => (
              <div key={step.number} className="relative flex gap-6 sm:gap-8">
                {/* Step Number */}
                <div className="shrink-0 relative z-10">
                  <div className="size-14 rounded-2xl bg-card border border-primary/20 flex items-center justify-center shadow-lg shadow-primary/[0.05]">
                    <span className="font-bold text-primary text-lg">
                      {step.number}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="flex-1 pb-2">
                  <Card className="bg-card/30 border-border/50 hover:border-border/80 transition-colors p-0 gap-0">
                    <CardContent className="p-6 sm:p-8">
                      <span className="inline-block text-xs font-medium text-primary/70 tracking-wide uppercase mb-2">
                        {step.detail}
                      </span>
                      <h3 className="font-semibold text-xl mb-3">
                        {step.title}
                      </h3>
                      <p className="text-muted-foreground leading-relaxed">
                        {step.description}
                      </p>
                    </CardContent>
                  </Card>
                </div>
              </div>
            ))}
          </div>

          {/* Final CTA after steps */}
          <div className="mt-12 text-center">
            <Button
              asChild
              variant="outline"
              className="border-primary/20 bg-primary/10 text-primary hover:bg-primary/20 hover:text-primary"
            >
              <a href={CTA_URL}>
                立即开始三步接入
                <ArrowRight className="size-3.5" />
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
