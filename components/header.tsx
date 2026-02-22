import { MessageSquare, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/theme-toggle";

const CTA_URL = "https://zerocat.dev/app/commentservice";

export function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-border/40 backdrop-blur-xl bg-background/60">
      <nav
        className="mx-auto max-w-6xl flex items-center justify-between px-6 h-16"
        aria-label="主导航"
      >
        <a href="/" className="flex items-center gap-2.5 group" aria-label="ZeroCat 首页">
          <div className="size-8 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
            <MessageSquare className="size-4 text-primary" />
          </div>
          <span className="font-bold text-sm tracking-tight">
            <span className="text-foreground">ZeroCat</span>
            <span className="text-muted-foreground font-normal mx-1">/</span>
            <span className="text-primary">Waline</span>
          </span>
        </a>

        <div className="hidden md:flex items-center gap-8 text-sm text-muted-foreground">
          <a href="#features" className="hover:text-foreground transition-colors">
            功能
          </a>
          <a href="#comparison" className="hover:text-foreground transition-colors">
            对比
          </a>
          <a href="#steps" className="hover:text-foreground transition-colors">
            使用流程
          </a>
          <a href="#compatibility" className="hover:text-foreground transition-colors">
            兼容性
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
