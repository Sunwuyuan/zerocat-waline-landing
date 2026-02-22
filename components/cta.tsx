import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const CTA_URL = "https://zerocat.dev/app/commentservice";

export function CTA() {
  return (
    <section
      className="relative py-28 sm:py-36 overflow-hidden"
      aria-labelledby="cta-heading"
    >
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-border to-transparent" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px]">
          <div className="absolute inset-0 bg-gradient-to-r from-primary/10 via-emerald-500/5 to-teal-500/10 rounded-full blur-[120px]" />
        </div>
      </div>

      <div className="relative z-10 mx-auto max-w-3xl px-6 text-center">
        <h2
          id="cta-heading"
          className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight mb-6"
        >
          <span className="bg-gradient-to-r from-foreground via-foreground to-muted-foreground bg-clip-text text-transparent">
            免费开始使用
          </span>
        </h2>
        <p className="text-muted-foreground text-lg sm:text-xl leading-relaxed mb-10 max-w-xl mx-auto">
          创建你的评论空间，获取 serverURL，
          <br className="hidden sm:block" />
          几分钟内接入你的网站。
        </p>

        <Button
          asChild
          size="lg"
          className="rounded-2xl px-10 py-6 text-lg shadow-2xl shadow-primary/20 hover:shadow-primary/30 hover:-translate-y-0.5 transition-all"
        >
          <a href={CTA_URL}>
            创建评论空间
            <ArrowRight className="size-[18px]" />
          </a>
        </Button>

        <p className="mt-5 text-sm text-muted-foreground/60">
          无需信用卡 · 永久免费 · 即刻可用
        </p>
      </div>
    </section>
  );
}
