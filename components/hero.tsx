import { ArrowRight, ArrowDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";

const CTA_URL = "https://zerocat.dev/app/commentservice";

export function Hero() {
  return (
    <section
      className="relative min-h-[92vh] flex items-center justify-center overflow-hidden pt-16"
      aria-label="介绍"
    >
      {/* Background effects */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[600px] opacity-30">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/40 via-transparent to-transparent rounded-full blur-[120px]" />
          <div className="absolute top-20 right-0 w-[400px] h-[400px] bg-gradient-to-bl from-emerald-500/20 via-transparent to-transparent rounded-full blur-[100px]" />
        </div>
      </div>

      <div className="relative z-10 mx-auto max-w-4xl px-6 text-center">
        {/* Badge */}
        <div className="mb-8">
          <Badge variant="outline" className="border-primary/20 bg-primary/5 text-primary gap-2 px-4 py-1.5">
            <span className="relative flex size-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75" />
              <span className="relative inline-flex rounded-full size-2 bg-primary" />
            </span>
            永久免费 · 零配置
          </Badge>
        </div>

        {/* Headline */}
        <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.1] mb-6">
          <span className="text-foreground">免费的 Waline</span>
          <br />
          <span className="bg-gradient-to-r from-primary via-emerald-400 to-teal-300 bg-clip-text text-transparent">
            评论后端托管
          </span>
        </h1>

        {/* Subtitle */}
        <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed mb-10 font-light">
          无需自建服务器，无需数据库配置。
          <br className="hidden sm:block" />
          免费托管完整的 Waline 后端，直接配合官方客户端使用。
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button asChild size="lg" className="rounded-xl px-8 py-6 text-base shadow-lg shadow-primary/20 hover:shadow-xl hover:shadow-primary/25 hover:-translate-y-0.5 transition-all">
            <a href={CTA_URL}>
              创建评论空间
              <ArrowRight className="size-4" />
            </a>
          </Button>
          <Button asChild variant="outline" size="lg" className="rounded-xl px-8 py-6 text-base">
            <a href="#features">
              了解详情
              <ArrowDown className="size-3.5" />
            </a>
          </Button>
        </div>

        {/* Code preview */}
        <div className="mt-16">
          <Card className="mx-auto max-w-lg bg-card/80 backdrop-blur-sm shadow-2xl shadow-black/10 dark:shadow-black/40 p-0 gap-0">
            <div className="flex items-center gap-2 px-4 py-3 border-b border-border/40">
              <div className="flex gap-1.5">
                <div className="size-3 rounded-full bg-red-500/60" />
                <div className="size-3 rounded-full bg-yellow-500/60" />
                <div className="size-3 rounded-full bg-green-500/60" />
              </div>
              <span className="text-xs text-muted-foreground/60 font-mono ml-2">
                配置示例
              </span>
            </div>
            <pre className="px-5 py-4 text-sm leading-relaxed overflow-x-auto text-left">
              <code className="font-mono">
                <span className="text-muted-foreground/60">import</span>{" "}
                <span className="text-emerald-600 dark:text-emerald-400">Waline</span>{" "}
                <span className="text-muted-foreground/60">from</span>{" "}
                <span className="text-amber-600 dark:text-amber-300">{`'@waline/client'`}</span>
                {"\n\n"}
                <span className="text-emerald-600 dark:text-emerald-400">Waline</span>
                <span className="text-muted-foreground/60">{`.init({`}</span>
                {"\n"}
                {"  "}
                <span className="text-sky-600 dark:text-sky-300">el</span>
                <span className="text-muted-foreground/60">:</span>{" "}
                <span className="text-amber-600 dark:text-amber-300">{`'#waline'`}</span>
                <span className="text-muted-foreground/60">,</span>
                {"\n"}
                {"  "}
                <span className="text-sky-600 dark:text-sky-300">serverURL</span>
                <span className="text-muted-foreground/60">:</span>{" "}
                <span className="text-primary">{`'https://your-space.zerocat.dev'`}</span>
                {"\n"}
                <span className="text-muted-foreground/60">{`})`}</span>
              </code>
            </pre>
          </Card>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2" aria-hidden="true">
        <div className="flex flex-col items-center gap-2 text-muted-foreground/40">
          <span className="text-xs tracking-widest uppercase">scroll</span>
          <div className="w-px h-8 bg-gradient-to-b from-muted-foreground/40 to-transparent" />
        </div>
      </div>
    </section>
  );
}
