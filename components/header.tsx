import Link from "next/link";
import { ArrowRight, MessageSquare } from "lucide-react";
import { ThemeToggle } from "@/components/theme-toggle";
import { Button } from "@/components/ui/button";

const CTA_URL = "https://zerocat.dev/app/commentservice";

export function Header() {
  return (
    <header className="fixed left-0 right-0 top-0 z-50 border-b border-border/60 bg-background/75 backdrop-blur-xl">
      <nav
        className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6"
        aria-label="主导航"
      >
        <Link href="/" className="group flex items-center gap-2.5" aria-label="ZeroCat 首页">
          <div className="flex size-8 items-center justify-center rounded-lg border bg-muted/60 transition-colors group-hover:bg-muted">
            <MessageSquare className="size-4" />
          </div>
          <span className="text-sm font-semibold tracking-tight">ZeroCat / Waline</span>
        </Link>

        <div className="hidden items-center gap-7 text-sm text-muted-foreground md:flex">
          <a href="#comparison" className="transition-colors hover:text-foreground">
            为什么选择托管
          </a>
          <a href="#features" className="transition-colors hover:text-foreground">
            托管服务包含
          </a>
          <a href="#steps" className="transition-colors hover:text-foreground">
            使用流程
          </a>
          <a href="#compatibility" className="transition-colors hover:text-foreground">
            完全兼容
          </a>
          <a href="#demo" className="transition-colors hover:text-foreground">
            试一试
          </a>
        </div>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <Button asChild size="sm">
            <a href={CTA_URL}>
              免费开始
              <ArrowRight className="size-3.5" />
            </a>
          </Button>
        </div>
      </nav>
    </header>
  );
}
