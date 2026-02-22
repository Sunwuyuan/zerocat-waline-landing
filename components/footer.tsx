import { MessageSquare } from "lucide-react";
import { Separator } from "@/components/ui/separator";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer role="contentinfo">
      <Separator />
      <div className="py-10 mx-auto max-w-6xl px-6">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <div className="size-6 rounded-md bg-primary/10 border border-primary/20 flex items-center justify-center">
              <MessageSquare className="size-3 text-primary" />
            </div>
            <span className="text-sm text-muted-foreground">
              &copy; {currentYear}{" "}
              <a
                href="https://zerocat.dev"
                className="hover:text-foreground transition-colors"
              >
                ZeroCat
              </a>
              . Waline 托管服务。
            </span>
          </div>

          <div className="flex items-center gap-6 text-sm text-muted-foreground/60">
            <a
              href="https://waline.js.org"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-muted-foreground transition-colors"
            >
              Waline 官方文档
            </a>
            <a
              href="https://zerocat.dev"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-muted-foreground transition-colors"
            >
              ZeroCat
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
