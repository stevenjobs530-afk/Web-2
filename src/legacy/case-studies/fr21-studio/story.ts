export type Language = "en" | "zh";

// Set either value to an empty string to omit the company name from that edition.
const CLIENT_NAME = { en: "Jiangnan Fengran Co., Ltd.", zh: "江南枫然​有限​公司" };

const media = `${import.meta.env.BASE_URL}media/fr21-studio/`;
export const photo = (id: number) => `${media}demo-${id}.webp`;
export const still = (name: "vials-hero" | "vials-group") => `${media}${name}.webp`;

export const story = {
  en: {
    title: "Fr21 Studio — Zishun Gao",
    description: "How I built a collaboration platform for a skincare brand to review Xiaohongshu and WeChat content.",
    back: "Back to Portfolio", nav: "Case study navigation", switch: "Switch to Chinese",
    links: ["Workflow", "Demo", "Delivery"],
    intro: "Which draft did the client approve? I built a shared workspace where a skincare brand can answer that question for every image and caption.",
    heroAlt: "Five Fr21 ampoule vials with orange, purple, green, blue and black caps. Studio photo of the real products.",
    flowAlt: "Fr21 amber ampoules above five clear vials. Studio photo of the real products.",
    tryDemo: "Try the demo", process: "Follow a post",
    role: "Client collaboration platform", dates: "December 2026 – present",
    context: "01 / The brief", heading: "A photo and a caption can have different answers.",
    client: `Fr21 is the professional skincare brand of ${CLIENT_NAME.en ? CLIENT_NAME.en + ", a" : "a"} Sino-Korean company. It sells through salons. Under a paid monthly contract, I design the brand’s Xiaohongshu (RedNote) and WeChat content.`,
    problem: "We used WeChat for product photos, drafts and approvals. Chat compressed the photos. As new versions arrived, earlier drafts got lost and it became hard to tell which version the client had approved.",
    decision: "I made the post the unit of work. Each post has a publication date and channel, a comment board and two separate decisions. The client can approve a photo and ask for a new headline without reopening the photo.",
    workflow: "02 / The workflow",
    stages: [
      ["Received", "The client hands over a new product in three steps. The form requires the product’s filed claims. Prices stay out of the copy. Full-quality photos and ZIP files go straight to cloud storage, and interrupted uploads can resume."],
      ["In design", "I prepare the visuals and review the writing. An AI agent can draft copy and revise it after client suggestions. Its API and MCP server only allow it to create drafts. I have to confirm each one before the client can see it."],
      ["Awaiting review", "The client opens the post on the publishing calendar. Images and copy each have their own version history and a side-by-side view with v1. Feedback stays with the post on the relevant channel."],
      ["Approved", "Both decisions must be in. The calendar shows the approved post against its publication date. After review I archive the originals locally, and storage alerts tell me when cloud usage needs attention."],
    ],
    demo: "03 / Interactive demo", demoTitle: "Take both sides of a review.",
    guide: "Open the first post and approve its images. In Copy, switch to the vendor desk to check the AI draft. Confirm it, then compare versions as the client.",
    delivery: "04 / Delivery", deliveryTitle: "The client had to open it from mainland China.",
    constraint: "My first version ran on Vercel with files in Cloudflare R2. The client’s team works in mainland China, where *.vercel.app was blocked and R2 was slow. Even a well-organised review is of little use if the original photo won’t load.",
    move: "I moved the Next.js site to a Tencent Cloud server in Hong Kong behind Caddy, and the files to a Tencent Cloud COS bucket in Shanghai. I kept Supabase Postgres with row-level security on every table.",
    layers: [["Site", "Vercel", "Hong Kong"], ["Originals", "Cloudflare R2", "Shanghai"], ["Database", "Supabase Postgres", "Unchanged"]],
    build: "05 / Build & handover", buildTitle: "From first version to client review",
    ownership: "I designed the workflow and directed the AI coding agents that built it. Claude led the coding work and reviewed it. ChatGPT Codex wrote the code. I also prepared a 21-page user manual for the client.",
    timeline: [
      ["8 Dec", "Built the first version."],
      ["9 Dec", "Added the publishing calendar, Xiaohongshu and WeChat channels, and the product hand-off form."],
      ["13 Dec", "Moved the site to Hong Kong."],
      ["14 Dec", "The client reviewed the platform and was satisfied."],
    ],
  },
  zh: {
    title: "Fr21 Studio 客户协作平台 — 高子舜",
    description: "我为​专业​护肤​品牌​搭建​协作​平台，​让甲乙​双方​按发布日​历分​别审核​小红书​和微信​的图片​与文案。",
    back: "返回​作品集", nav: "案例导航", switch: "切换​到英文",
    links: ["协作流程", "交互演示", "项目交付"],
    intro: "甲方​通过​的到底​是哪​一版？​我为​一个​专业​护肤​品牌​搭建​了协作​平台，​让每​篇帖子​的图片​和文案​都有​各自​的审核​记录。",
    heroAlt: "五支 Fr21 ​安瓶，​瓶盖​分别​为橙、​紫、​绿、​蓝、​黑色。​真实​产品​棚拍。",
    flowAlt: "三支​ Fr21 ​棕色​安瓶​在上，​五支​透明​安瓶​在下。​真实​产品​棚拍。",
    tryDemo: "体验演示", process: "查看​审核​流程",
    role: "客户​协作​平台", dates: "2026 年​ 12 月​至今",
    context: "01 / ​合作​背景", heading: "图片​可以​定稿，​标题​还要​再改。",
    client: `Fr21 是中韩化妆品公司${CLIENT_NAME.zh}旗下的专业护肤品牌，通过美容院销售。双方按月付费合作，我作为乙方，负责为甲方设计小红书和微信内容。`,
    problem: "最初，​产品​照片、​文案​草稿​和审核意见​都在​微信​里传。​照片​被压缩，​旧稿​被新​消息​淹没。​等到​要发布​时，​很难确​认甲​方究竟​通过​了哪​一版。",
    decision: "我把​协作​流程​按帖子​组织​起来。​每篇​帖子​都有​发布​日期、​所属​渠道​和独立​留言板，​图片​和文案​分开​审核。​甲方​可以​直接​通过​图片，​要求​修改​标题，​改完​只需再​审文案。",
    workflow: "02 / ​协作​流程",
    stages: [
      ["已收到", "甲方​通过​三步​表单交接​新品，​必须​填写​产品​备案​功效。​价格​不会​出现在​文案​中。​原图​和 ZIP ​文件​直传云​存储，​上传​中断​后可以​续传。"],
      ["设计中", "我负责​设计​图片、​把关文案。​AI​ 智​能体​起草文案，​也能​根据​甲方意见​改稿。​它通过​ API ​和 MCP ​服务​只能​创建​草稿。​每一​稿都​要经过​我确认，​甲方​才能​看到。"],
      ["待审核", "甲方​从发布​日历​打开​帖子，​分别​查看​图片​和文案​的历史​版本，​与第一​版并​排对​比。​每条​意见​都留​在对​应渠道、​对应​帖子​的留言​板里。"],
      ["已通过", "图片​和文案​都通过​后，​日历​才会​在相应​的发布​日期​显示​整篇​已通过。​审核​结束​后，​我把​原图​归档​到本地，​云存储​用量​达到​预警值​时会​收到​提醒。"],
    ],
    demo: "03 / 交互​演示", demoTitle: "分别​体验​甲乙​双方​的审核​流程",
    guide: "打开​第一​篇帖子，​先通过​图片。​进入​「文案」，​切到​乙方​工作​台查​看 ​AI ​草稿。​确认​后，​再以​甲方​身份​对比​版本。",
    delivery: "04 / ​项目​交付", deliveryTitle: "甲方团队​在中国​内地，​得能​打开​网站，​也得​能加载​原图。",
    constraint: "第一​版网站​部署​在 Vercel，​文件​放在​ Cloudflare ​R2。​甲方团队​在中国​内地​办公，​无法​访问​ *.vercel.app，​加载​ R2 ​文件​也很​慢。​原图​打不​开，​审核​就进行​不下去。",
    move: "我把​ Next.js ​网站​迁到​腾讯云​香港​服务器，​用 Caddy ​做反向​代理。​文件​迁入​腾讯​云 COS 上海​存储桶。​数据​库继续​使用 Supabase Postgres，​每张​表都​启用​行级​安全​策略。",
    layers: [["网站", "Vercel", "香港"], ["原图", "Cloudflare R2", "上海"], ["数据库", "Supabase Postgres", "保持不变"]],
    build: "05 / ​开发​与移交", buildTitle: "从第一​版到​甲方​审阅",
    ownership: "我设计​了协作​流程，​并指挥​ AI ​编程智​能体​搭建平台。​Claude ​负责​主导​开发​和审查​代码，​ChatGPT Codex ​负责编写​代码。​我还​为甲方​准备​了 21 页​用户​手册。",
    timeline: [
      ["12 月​ 8 日", "完成​第一版。"],
      ["12 月​ 9 日", "加入​发布​日历、​小红书​与微信​双渠道，​以及​新品​交接​表单。"],
      ["12 月​ 13 日", "网站​迁至​香港。"],
      ["12 月​ 14 日", "甲方​查看​了平台，​对结果​表示​满意。"],
    ],
  },
} as const;
