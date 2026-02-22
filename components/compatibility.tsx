import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const platforms = [
  { name: "@waline/client", type: "官方客户端" },
  { name: "Vue", type: "框架" },
  { name: "React", type: "框架" },
  { name: "HTML", type: "原生" },
  { name: "Hexo", type: "静态站" },
  { name: "VuePress", type: "文档站" },
  { name: "Hugo", type: "静态站" },
  { name: "Waline API", type: "接口" },
];

export function Compatibility() {
  return (
    <section
      id="compatibility"
      className="relative py-28 sm:py-36 overflow-hidden"
      aria-labelledby="compat-heading"
    >
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-border to-transparent" />
      </div>

      <div className="relative z-10 mx-auto max-w-6xl px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left: Content */}
          <div>
            <span className="inline-block text-sm font-medium text-primary tracking-wide uppercase mb-4">
              完全兼容
            </span>
            <h2
              id="compat-heading"
              className="text-3xl sm:text-4xl font-bold tracking-tight mb-6 leading-tight"
            >
              与 Waline 官方客户端
              <br />
              无缝对接
            </h2>
            <p className="text-muted-foreground text-lg leading-relaxed mb-8">
              托管后端提供标准的 Waline Server API，你可以直接使用{" "}
              <code className="text-sm font-mono bg-muted/50 px-1.5 py-0.5 rounded">
                @waline/client
              </code>{" "}
              或任何兼容 Waline 协议的客户端。已有 Waline 站点迁移过来也很简单，只需替换{" "}
              <code className="text-sm font-mono bg-muted/50 px-1.5 py-0.5 rounded">
                serverURL
              </code>{" "}
              即可。
            </p>

            {/* Code snippet */}
            <Card className="bg-card/50 p-0 gap-0 overflow-hidden">
              <div className="flex items-center gap-2 px-4 py-2.5 border-b border-border/40 bg-muted/20">
                <span className="text-xs font-mono text-muted-foreground/60">
                  迁移只需一步
                </span>
              </div>
              <pre className="px-5 py-4 text-sm leading-relaxed overflow-x-auto">
                <code className="font-mono">
                  <span className="text-muted-foreground/50">
                    {`// 替换 serverURL 即可完成迁移`}
                  </span>
                  {"\n"}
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
                  <span className="text-muted-foreground/40 line-through">
                    {`serverURL: 'https://old-server.example.com'`}
                  </span>
                  {"\n"}
                  {"  "}
                  <span className="text-sky-600 dark:text-sky-300">serverURL</span>
                  <span className="text-muted-foreground/60">:</span>{" "}
                  <span className="text-primary">
                    {`'https://your-space.zerocat.dev'`}
                  </span>
                  {"\n"}
                  <span className="text-muted-foreground/60">{`})`}</span>
                </code>
              </pre>
            </Card>
          </div>

          {/* Right: Platforms */}
          <div>
            <div className="grid grid-cols-2 gap-3.5">
              {platforms.map((platform) => (
                <Card
                  key={platform.name}
                  className="group bg-card/30 border-border/50 hover:border-primary/30 hover:bg-card/60 transition-all duration-300 p-0 gap-0"
                >
                  <CardContent className="p-5">
                    <div className="flex items-center justify-between mb-2">
                      <Badge
                        variant="secondary"
                        className="text-[0.65rem] font-medium uppercase tracking-wide px-1.5 py-0"
                      >
                        {platform.type}
                      </Badge>
                      <div className="size-2 rounded-full bg-primary/40 group-hover:bg-primary transition-colors" />
                    </div>
                    <span className="font-semibold text-[0.938rem]">
                      {platform.name}
                    </span>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
