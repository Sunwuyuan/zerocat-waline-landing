import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const CTA_URL = "https://zerocat.dev/app/commentservice";

export function CTA() {
  return (
    <section id="start" className="pb-24 pt-10 sm:pt-14" aria-labelledby="cta-heading">
      <div className="mx-auto max-w-6xl px-6">
        <Card className="border-border/70 bg-card/90">
          <CardHeader className="text-center">
            <CardTitle id="cta-heading" className="text-3xl font-semibold tracking-tight sm:text-4xl">
              免费开始使用
            </CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col items-center gap-6 px-6 pb-12 text-center sm:px-12">
            <p className="max-w-2xl text-base leading-7 text-muted-foreground sm:text-lg">
              创建你的评论空间，获取 serverURL，几分钟内接入你的网站
            </p>
            <Button asChild size="lg" className="min-w-44">
              <a href={CTA_URL}>
                创建你的评论空间
                <ArrowRight className="size-4" />
              </a>
            </Button>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
