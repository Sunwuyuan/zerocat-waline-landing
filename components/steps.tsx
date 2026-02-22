import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const steps = [
  {
    number: "01",
    title: "创建评论空间",
    description: "填写空间名称，平台自动为你分配一个 Waline 后端实例和 serverURL。",
  },
  {
    number: "02",
    title: "配置你的偏好",
    description: "在管理面板中设置审核模式、通知渠道、反垃圾规则等，按需开启。",
  },
  {
    number: "03",
    title: "嵌入你的网站",
    description: "将 serverURL 填入 @waline/client 的配置中，评论区立即生效。",
  },
];

export function Steps() {
  return (
    <section id="steps" className="py-16 sm:py-24" aria-labelledby="steps-heading">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mx-auto max-w-3xl text-center">
          <Badge variant="secondary" className="rounded-full px-3 py-1">
            使用流程
          </Badge>
          <h2
            id="steps-heading"
            className="mt-4 text-balance text-3xl font-semibold tracking-tight sm:text-4xl"
          >
            三步完成接入
          </h2>
        </div>

        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {steps.map((step) => (
            <Card key={step.number} className="border-border/70 bg-card/90">
              <CardHeader className="pb-3">
                <span className="text-sm font-medium text-muted-foreground">{step.number}</span>
                <CardTitle className="text-xl">{step.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm leading-6 text-muted-foreground sm:text-base">{step.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
