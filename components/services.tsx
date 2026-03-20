import { Cloud, Shield, Database, Code, Network, Cpu } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

const services = [
  {
    icon: Cloud,
    title: "云计算服务",
    description: "提供企业级云基础设施解决方案，包括云服务器、云存储、云数据库等服务，助力企业快速上云。",
  },
  {
    icon: Shield,
    title: "网络安全",
    description: "全方位的网络安全防护服务，包括防火墙、入侵检测、安全审计、漏洞扫描等，保障企业数据安全。",
  },
  {
    icon: Database,
    title: "大数据分析",
    description: "专业的大数据采集、存储、分析和可视化服务，帮助企业洞察数据价值，驱动业务决策。",
  },
  {
    icon: Code,
    title: "软件开发",
    description: "定制化软件开发服务，覆盖Web应用、移动端应用、企业管理系统等，满足各类业务需求。",
  },
  {
    icon: Network,
    title: "网络架构",
    description: "专业的企业网络规划与部署，包括SD-WAN、网络优化、负载均衡等，确保网络稳定高效。",
  },
  {
    icon: Cpu,
    title: "AI 解决方案",
    description: "人工智能技术应用服务，包括机器学习、自然语言处理、计算机视觉等，赋能企业智能化转型。",
  },
]

export function Services() {
  return (
    <section id="services" className="py-24 bg-card/50">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-primary text-sm font-medium tracking-wider uppercase">
            我们的服务
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mt-4 mb-6 text-balance">
            全方位的网络技术解决方案
          </h2>
          <p className="text-muted-foreground text-lg leading-relaxed text-pretty">
            我们提供从基础设施到应用层的全栈技术服务，
            帮助企业构建安全、高效、智能的数字化体系。
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service) => (
            <Card 
              key={service.title}
              className="bg-card border-border hover:border-primary/50 transition-all duration-300 group"
            >
              <CardHeader>
                <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                  <service.icon className="h-6 w-6 text-primary" />
                </div>
                <CardTitle className="text-foreground">{service.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-muted-foreground leading-relaxed">
                  {service.description}
                </CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
