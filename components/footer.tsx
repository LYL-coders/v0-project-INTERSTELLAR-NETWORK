import Link from "next/link"
import { Github, Linkedin, Twitter } from "lucide-react"

const footerLinks = {
  services: [
    { name: "云计算服务", href: "#services" },
    { name: "网络安全", href: "#services" },
    { name: "大数据分析", href: "#services" },
    { name: "软件开发", href: "#services" },
  ],
  company: [
    { name: "关于我们", href: "#about" },
    { name: "团队介绍", href: "#about" },
    { name: "合作伙伴", href: "#" },
    { name: "加入我们", href: "#" },
  ],
  support: [
    { name: "技术支持", href: "#contact" },
    { name: "文档中心", href: "#" },
    { name: "常见问题", href: "#" },
    { name: "联系我们", href: "#contact" },
  ],
}

const socialLinks = [
  { name: "GitHub", icon: Github, href: "#" },
  { name: "LinkedIn", icon: Linkedin, href: "#" },
  { name: "Twitter", icon: Twitter, href: "#" },
]

export function Footer() {
  return (
    <footer className="bg-card border-t border-border">
      <div className="container mx-auto px-4 md:px-6 py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 lg:gap-16">
          <div className="col-span-2 md:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <div className="relative h-8 w-8">
                <div className="absolute inset-0 rounded-full bg-primary/20" />
                <div className="absolute inset-1 rounded-full bg-primary/40" />
                <div className="absolute inset-2 rounded-full bg-primary" />
              </div>
              <span className="text-lg font-bold tracking-tight text-foreground">
                INTERSTELLAR
              </span>
            </Link>
            <p className="text-sm text-muted-foreground leading-relaxed mb-6 max-w-xs">
              专业的网络技术解决方案提供商，致力于为企业提供创新的数字化转型服务。
            </p>
            <div className="flex gap-4">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  className="h-9 w-9 rounded-lg bg-secondary flex items-center justify-center text-muted-foreground hover:text-primary hover:bg-primary/10 transition-colors"
                  aria-label={social.name}
                >
                  <social.icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-semibold text-foreground mb-4">服务项目</h4>
            <ul className="space-y-3">
              {footerLinks.services.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-primary transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-foreground mb-4">关于公司</h4>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-primary transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-foreground mb-4">支持与帮助</h4>
            <ul className="space-y-3">
              {footerLinks.support.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-primary transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-border mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-muted-foreground">
            © 2024 INTERSTELLAR NETWORK TECHNOLOGY. All rights reserved.
          </p>
          <div className="flex gap-6">
            <Link href="#" className="text-sm text-muted-foreground hover:text-primary transition-colors">
              隐私政策
            </Link>
            <Link href="#" className="text-sm text-muted-foreground hover:text-primary transition-colors">
              服务条款
            </Link>
            <Link href="#" className="text-sm text-muted-foreground hover:text-primary transition-colors">
              ICP备案
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
