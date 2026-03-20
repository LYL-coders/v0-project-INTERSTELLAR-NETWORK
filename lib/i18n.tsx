"use client"

import { createContext, useContext, useState, ReactNode } from "react"

type Locale = "en" | "zh"

interface I18nContextType {
  locale: Locale
  setLocale: (locale: Locale) => void
  t: (key: string) => string
}

const translations = {
  en: {
    // Header
    "nav.home": "Home",
    "nav.games": "Games",
    "nav.about": "About",
    "nav.careers": "Careers",
    "nav.contact": "Contact",
    "header.login": "Login",
    "header.contact": "Contact Us",

    // Hero
    "hero.badge": "Next-Gen Gaming Experience",
    "hero.title1": "Create Worlds.",
    "hero.title2": "Inspire Gamers.",
    "hero.description": "INTERSTELLAR NETWORK TECHNOLOGY is a leading game development studio dedicated to crafting immersive gaming experiences. From AAA titles to indie gems, we push the boundaries of interactive entertainment.",
    "hero.cta.primary": "Explore Our Games",
    "hero.cta.secondary": "Join Our Team",
    "hero.stat.players": "Players Worldwide",
    "hero.stat.games": "Games Released",
    "hero.stat.awards": "Awards Won",

    // Services (Games)
    "games.label": "Our Games",
    "games.title": "Immersive Worlds, Unforgettable Adventures",
    "games.description": "Experience our portfolio of groundbreaking titles that have captivated millions of players around the globe.",
    "games.1.title": "Stellar Odyssey",
    "games.1.desc": "An epic space exploration RPG featuring vast galaxies, alien civilizations, and a compelling narrative that spans the cosmos.",
    "games.2.title": "Shadow Realm",
    "games.2.desc": "A dark fantasy action game where players battle ancient evils in a beautifully crafted world filled with secrets and lore.",
    "games.3.title": "Cyber Nexus",
    "games.3.desc": "A cyberpunk multiplayer shooter set in a dystopian future where players compete in high-stakes tactical combat.",
    "games.4.title": "Dragon Kingdom",
    "games.4.desc": "A strategy game where players build empires, train dragons, and wage epic battles for dominance across the realm.",
    "games.5.title": "Speed Legends",
    "games.5.desc": "An adrenaline-pumping racing game featuring exotic cars, dynamic weather, and tracks set in stunning global locations.",
    "games.6.title": "Mystic Quest Mobile",
    "games.6.desc": "A mobile RPG adventure with gacha mechanics, guild battles, and an ever-expanding story universe.",

    // About
    "about.label": "About Us",
    "about.title": "Crafting Dreams Into Digital Reality",
    "about.description": "INTERSTELLAR NETWORK TECHNOLOGY was founded with a vision to create games that inspire and connect players worldwide. Our team of passionate developers, artists, and storytellers work together to push the boundaries of what's possible in gaming.",
    "about.feature.1": "Over 200 talented developers, artists, and designers",
    "about.feature.2": "State-of-the-art motion capture and audio studios",
    "about.feature.3": "Proprietary game engine optimized for next-gen platforms",
    "about.feature.4": "Global player community spanning 50+ countries",
    "about.timeline.title": "Our Journey",
    "about.timeline.1": "Founded with a dream to revolutionize gaming",
    "about.timeline.2": "Released our first AAA title to critical acclaim",
    "about.timeline.3": "Reached 10 million players worldwide",
    "about.timeline.4": "Expanded to multiple studios, 50M+ players",

    // Contact
    "contact.label": "Contact Us",
    "contact.title": "Let's Create Something Amazing",
    "contact.description": "Whether you're interested in partnerships, career opportunities, or just want to say hello, we'd love to hear from you.",
    "contact.email.label": "Email",
    "contact.phone.label": "Phone",
    "contact.address.label": "Headquarters",
    "contact.address.value": "88 Tech Park, San Francisco, CA 94105",
    "contact.hours.title": "Office Hours",
    "contact.hours.1": "Monday - Friday: 9:00 AM - 6:00 PM",
    "contact.hours.2": "Support: 24/7 Online",
    "contact.form.name": "Name",
    "contact.form.name.placeholder": "Enter your name",
    "contact.form.email": "Email",
    "contact.form.email.placeholder": "Enter your email",
    "contact.form.company": "Company / Organization",
    "contact.form.company.placeholder": "Enter your company name",
    "contact.form.message": "Message",
    "contact.form.message.placeholder": "Tell us about your inquiry...",
    "contact.form.submit": "Send Message",
    "contact.form.success": "Thank you for your message! We'll get back to you soon.",

    // Footer
    "footer.description": "A leading game development studio creating immersive experiences for players worldwide.",
    "footer.games": "Our Games",
    "footer.company": "Company",
    "footer.company.about": "About Us",
    "footer.company.team": "Our Team",
    "footer.company.partners": "Partners",
    "footer.company.careers": "Careers",
    "footer.support": "Support",
    "footer.support.help": "Help Center",
    "footer.support.docs": "Documentation",
    "footer.support.faq": "FAQ",
    "footer.support.contact": "Contact Us",
    "footer.copyright": "INTERSTELLAR NETWORK TECHNOLOGY. All rights reserved.",
    "footer.privacy": "Privacy Policy",
    "footer.terms": "Terms of Service",
  },
  zh: {
    // Header
    "nav.home": "首页",
    "nav.games": "游戏",
    "nav.about": "关于我们",
    "nav.careers": "加入我们",
    "nav.contact": "联系我们",
    "header.login": "登录",
    "header.contact": "联系我们",

    // Hero
    "hero.badge": "次世代游戏体验",
    "hero.title1": "创造世界，",
    "hero.title2": "点燃激情。",
    "hero.description": "INTERSTELLAR NETWORK TECHNOLOGY 是一家领先的游戏开发工作室，致力于打造沉浸式游戏体验。从3A大作到独立佳作，我们不断突破互动娱乐的边界。",
    "hero.cta.primary": "探索我们的游戏",
    "hero.cta.secondary": "加入我们",
    "hero.stat.players": "全球玩家",
    "hero.stat.games": "已发行游戏",
    "hero.stat.awards": "获得奖项",

    // Services (Games)
    "games.label": "我们的游戏",
    "games.title": "沉浸世界，难忘冒险",
    "games.description": "体验我们突破性的游戏作品，它们已经吸引了全球数百万玩家。",
    "games.1.title": "星际奥德赛",
    "games.1.desc": "一款史诗级太空探索RPG，拥有广袤的银河系、外星文明和跨越宇宙的引人入胜的故事。",
    "games.2.title": "暗影之境",
    "games.2.desc": "一款黑暗奇幻动作游戏，玩家在充满秘密和传说的精美世界中与远古邪恶战斗。",
    "games.3.title": "赛博连接",
    "games.3.desc": "一款设定在反乌托邦未来的赛博朋克多人射击游戏，玩家在高风险战术战斗中竞争。",
    "games.4.title": "龙之王国",
    "games.4.desc": "一款策略游戏，玩家建立帝国、训练巨龙，在王国中进行史诗级的统治之战。",
    "games.5.title": "极速传奇",
    "games.5.desc": "一款肾上腺素飙升的竞速游戏，拥有异国跑车、动态天气和设置在全球绝美地点的赛道。",
    "games.6.title": "神秘探险手游",
    "games.6.desc": "一款拥有抽卡机制、公会战和不断扩展的故事宇宙的移动RPG冒险游戏。",

    // About
    "about.label": "关于我们",
    "about.title": "将梦想化为数字现实",
    "about.description": "INTERSTELLAR NETWORK TECHNOLOGY 创立于创造能够激励和连接全球玩家的游戏的愿景。我们充满激情的开发者、艺术家和故事讲述者团队携手合作，不断突破游戏的可能性边界。",
    "about.feature.1": "超过200名才华横溢的开发者、艺术家和设计师",
    "about.feature.2": "最先进的动作捕捉和音频工作室",
    "about.feature.3": "为次世代平台优化的自研游戏引擎",
    "about.feature.4": "遍布50+国家的全球玩家社区",
    "about.timeline.title": "我们的历程",
    "about.timeline.1": "怀揣革新游戏的梦想成立",
    "about.timeline.2": "首款3A大作发布，广受好评",
    "about.timeline.3": "全球玩家突破1000万",
    "about.timeline.4": "扩展至多个工作室，5000万+玩家",

    // Contact
    "contact.label": "联系我们",
    "contact.title": "一起创造精彩",
    "contact.description": "无论您对合作、职业机会感兴趣，还是只想打个招呼，我们都很乐意收到您的来信。",
    "contact.email.label": "电子邮箱",
    "contact.phone.label": "联系电话",
    "contact.address.label": "总部地址",
    "contact.address.value": "上海市浦东新区科技园区88号",
    "contact.hours.title": "工作时间",
    "contact.hours.1": "周一至周五: 9:00 - 18:00",
    "contact.hours.2": "在线支持: 7×24小时",
    "contact.form.name": "姓名",
    "contact.form.name.placeholder": "请输入您的姓名",
    "contact.form.email": "邮箱",
    "contact.form.email.placeholder": "请输入您的邮箱",
    "contact.form.company": "公司/组织",
    "contact.form.company.placeholder": "请输入您的公司名称",
    "contact.form.message": "留言",
    "contact.form.message.placeholder": "请描述您的需求...",
    "contact.form.submit": "发送消息",
    "contact.form.success": "感谢您的留言！我们会尽快与您联系。",

    // Footer
    "footer.description": "领先的游戏开发工作室，为全球玩家创造沉浸式体验。",
    "footer.games": "我们的游戏",
    "footer.company": "公司",
    "footer.company.about": "关于我们",
    "footer.company.team": "团队介绍",
    "footer.company.partners": "合作伙伴",
    "footer.company.careers": "加入我们",
    "footer.support": "支持",
    "footer.support.help": "帮助中心",
    "footer.support.docs": "文档中心",
    "footer.support.faq": "常见问题",
    "footer.support.contact": "联系我们",
    "footer.copyright": "INTERSTELLAR NETWORK TECHNOLOGY. 保留所有权利。",
    "footer.privacy": "隐私政策",
    "footer.terms": "服务条款",
  },
}

const I18nContext = createContext<I18nContextType | undefined>(undefined)

export function I18nProvider({ children }: { children: ReactNode }) {
  const [locale, setLocale] = useState<Locale>("en")

  const t = (key: string): string => {
    return translations[locale][key as keyof typeof translations.en] || key
  }

  return (
    <I18nContext.Provider value={{ locale, setLocale, t }}>
      {children}
    </I18nContext.Provider>
  )
}

export function useI18n() {
  const context = useContext(I18nContext)
  if (!context) {
    throw new Error("useI18n must be used within an I18nProvider")
  }
  return context
}
