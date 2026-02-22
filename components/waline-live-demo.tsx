"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { init, type WalineInstance } from "@waline/client";

import "@waline/client/style";

import { Card, CardContent } from "@/components/ui/card";

const serverURL = "https://api.zcservice.houlang.cloud/comment/93859e68991080cd2ac237c44066de53";

export function WalineLiveDemo() {
  const pathname = usePathname();
  const containerRef = useRef<HTMLDivElement>(null);
  const walineRef = useRef<WalineInstance | null>(null);

  useEffect(() => {
    if (!serverURL || !containerRef.current) {
      return;
    }

    walineRef.current?.destroy();
    walineRef.current = init({
      el: containerRef.current,
      serverURL,
      reaction: true,
      path: pathname,
      lang: "zh-CN",
      dark: "html.dark",
      pageview: true
    });

    return () => {
      walineRef.current?.destroy();
      walineRef.current = null;
    };
  }, [pathname]);

  return (
    <Card className="border-border/70 bg-card/90">
      <CardContent className="p-4 sm:p-6">
        <div className="rounded-xl border bg-background/85 p-4">
          <div
            id="waline"
            ref={containerRef}
            className={
              serverURL
                ? "min-h-[320px]"
                : "min-h-[320px] rounded-lg bg-[linear-gradient(to_right,var(--border)_1px,transparent_1px),linear-gradient(to_bottom,var(--border)_1px,transparent_1px)] bg-[size:24px_24px] opacity-40"
            }
          />
        </div><div id="article-info">

          阅读量: <span className="waline-pageview-count" data-path='/' />

        </div>
      </CardContent>
    </Card>
  );
}
