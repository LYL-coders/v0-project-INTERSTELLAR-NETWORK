import { CheckCircle } from "lucide-react"

const features = [
  "拥有10年以上行业经验的专业技术团队",
  "通过ISO 27001信息安全管理体系认证",
  "7×24小时全天候技术支持服务",
  "灵活的解决方案，满足不同规模企业需求",
]

const timeline = [
  { year: "2015", event: "公司成立，专注网络基础设施服务" },
  { year: "2018", event: "云计算业务上线，服务客户突破100家" },
  { year: "2021", event: "AI解决方案发布，完成数字化服务全覆盖" },
  { year: "2024", event: "服务企业客户超过500家，业务覆盖全国" },
]

export function About() {
  return (
    <section id="about" className="py-24">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <span className="text-primary text-sm font-medium tracking-wider uppercase">
              关于我们
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mt-4 mb-6 text-balance">
              星际网络科技
              <br />
              您值得信赖的技术伙伴
            </h2>
            <p className="text-muted-foreground text-lg leading-relaxed mb-8 text-pretty">
              INTERSTELLAR NETWORK TECHNOLOGY 是一家专注于网络技术服务的创新型科技企业。
              我们致力于为企业客户提供高质量、高可靠性的数字化解决方案，
              帮助企业在数字化转型浪潮中把握机遇、实现增长。
            </p>

            <ul className="space-y-4">
              {features.map((feature) => (
                <li key={feature} className="flex items-start gap-3">
                  <CheckCircle className="h-5 w-5 text-primary mt-0.5 shrink-0" />
                  <span className="text-muted-foreground">{feature}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="relative">
            <div className="absolute -inset-4 bg-primary/5 rounded-2xl blur-2xl" />
            <div className="relative bg-card border border-border rounded-2xl p-8">
              <h3 className="text-xl font-semibold text-foreground mb-8">
                发展历程
              </h3>
              <div className="space-y-8">
                {timeline.map((item, index) => (
                  <div key={item.year} className="relative pl-8">
                    <div className="absolute left-0 top-0 h-full w-px bg-border">
                      {index === timeline.length - 1 && (
                        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-primary" />
                      )}
                    </div>
                    <div className="absolute left-0 top-1 -translate-x-1/2 w-2 h-2 rounded-full bg-primary/50" />
                    <span className="text-primary font-bold text-sm">
                      {item.year}
                    </span>
                    <p className="text-muted-foreground mt-1">
                      {item.event}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
