import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const CTA_URL = "https://zerocat.dev/app/commentservice";

export function Hero() {
  return (
    <section
      className="relative overflow-hidden pb-20 pt-28 sm:pb-24 sm:pt-36"
      aria-labelledby="hero-title"
    >
      <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,var(--border)_1px,transparent_1px),linear-gradient(to_bottom,var(--border)_1px,transparent_1px)] bg-[size:52px_52px] opacity-30" />
        <div className="absolute left-1/2 top-0 h-[420px] w-[920px] -translate-x-1/2 bg-[radial-gradient(ellipse_at_top,rgba(0,0,0,0.16),transparent_68%)] dark:bg-[radial-gradient(ellipse_at_top,rgba(255,255,255,0.2),transparent_68%)]" />
      </div>

      <div className="mx-auto max-w-6xl px-6">
        <div className="mx-auto max-w-3xl text-center">
          <h1
            id="hero-title"
            className="text-balance text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl"
          >
            免费的 Waline
            <br />
            评论后端托管
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-muted-foreground sm:text-lg">
            无需自建服务器，无需数据库配置。免费托管完整的 Waline 后端，直接配合官方客户端使用。
          </p>

          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Button asChild size="lg" className="min-w-40">
              <a href={CTA_URL}>
                免费开始使用
                <ArrowRight className="size-4" />
              </a>
            </Button>
            <Button asChild variant="outline" size="lg" className="min-w-40">
              <a href="#comparison">为什么选择托管</a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
