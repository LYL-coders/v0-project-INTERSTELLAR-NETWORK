"use client"

import { Button } from "@/components/ui/button"
import { ArrowRight, Globe, Zap, Shield } from "lucide-react"

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-16 overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary/10 via-background to-background" />
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      
      {/* Grid pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(56,189,248,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(56,189,248,0.03)_1px,transparent_1px)] bg-[size:50px_50px]" />
      
      <div className="container relative mx-auto px-4 md:px-6">
        <div className="flex flex-col items-center text-center max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-8">
            <Zap className="h-4 w-4" />
            <span>引领数字化转型新纪元</span>
          </div>
          
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight text-foreground mb-6">
            <span className="text-balance">连接未来，</span>
            <br />
            <span className="text-primary">星际网络科技</span>
          </h1>
          
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mb-10 leading-relaxed text-pretty">
            专业的网络技术解决方案提供商，致力于为企业提供创新的云计算、网络安全、
            数据分析及数字化转型服务，助力企业在数字时代腾飞。
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4">
            <Button size="lg" className="gap-2 text-base">
              开始咨询
              <ArrowRight className="h-4 w-4" />
            </Button>
            <Button variant="outline" size="lg" className="gap-2 text-base">
              了解更多
            </Button>
          </div>
          
          <div className="grid grid-cols-3 gap-8 mt-20 pt-10 border-t border-border w-full max-w-2xl">
            <div className="flex flex-col items-center gap-2">
              <Globe className="h-6 w-6 text-primary" />
              <span className="text-2xl md:text-3xl font-bold text-foreground">500+</span>
              <span className="text-sm text-muted-foreground">企业客户</span>
            </div>
            <div className="flex flex-col items-center gap-2">
              <Shield className="h-6 w-6 text-primary" />
              <span className="text-2xl md:text-3xl font-bold text-foreground">99.9%</span>
              <span className="text-sm text-muted-foreground">服务可用性</span>
            </div>
            <div className="flex flex-col items-center gap-2">
              <Zap className="h-6 w-6 text-primary" />
              <span className="text-2xl md:text-3xl font-bold text-foreground">24/7</span>
              <span className="text-sm text-muted-foreground">技术支持</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
