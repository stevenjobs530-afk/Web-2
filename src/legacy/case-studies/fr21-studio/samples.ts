import type { Language } from "./story";

export const samples = [
  {
    id: 1, day: 16, channel: "rednote",
    en: {
      name: "Diamond Ampoules", alt: "Three Fr21 amber ampoules with white caps",
      copy: [
        "The Diamond Ampoules come as three amber glass vials.",
        "Three amber vials on the treatment trolley, each with its own coloured band. A closer look at Fr21's Diamond Ampoules.",
        "Three amber vials, three coloured bands. Which one would you reach for first?",
      ],
    },
    zh: {
      name: "钻石安瓶", alt: "三支​白盖​的 Fr21 ​棕色​安瓶",
      copy: [
        "钻石​安瓶，​三支​一组，​棕色​玻璃​瓶装。",
        "护理​推车​上的​三支​棕色​安瓶，​各有​一条​不同​颜色​的标签带。​一起​近看 ​Fr21 钻石​安瓶。",
        "三支​棕色​安瓶，​三种​颜色​的标签带。​你会​先拿起​哪一​支？",
      ],
    },
  },
  {
    id: 2, day: 18, channel: "wechat",
    en: {
      name: "Moisturising Sheet Mask", alt: "Fr21 sheet mask sachets in white and blue",
      copy: [
        "Introducing our moisturising sheet masks in individual sachets.",
        "At the end of a salon day, the white and blue sachets are stacked ready for tomorrow. Meet the Fr21 sheet mask.",
        "Sheet masks stacked on the salon shelf. How do you wind down at the end of the day?",
      ],
    },
    zh: {
      name: "保湿​精华面膜", alt: "白蓝​配色​的 Fr21 ​独立​包装​面膜",
      copy: [
        "保湿​精华面膜，​独立​包装。",
        "美容院​打烊前，​白蓝​相间​的面膜​一片​片叠好，​为明天​做准备。​这是​ Fr21 ​保湿​精华面膜。",
        "货架上​的面膜​已经​叠好。​忙完​一天，​你会​怎样​放松？",
      ],
    },
  },
  {
    id: 3, day: 21, channel: "rednote",
    en: {
      name: "Moisture Essence", alt: "A clear Fr21 dropper bottle with a white dropper",
      copy: [
        "Moisture Essence comes in a clear dropper bottle.",
        "Afternoon light through a clear bottle on the salon counter. A closer look at the Fr21 Moisture Essence.",
        "A clear bottle in the afternoon light. What would you call this shade of blue?",
      ],
    },
    zh: {
      name: "水分​安瓶​精华", alt: "白色​滴头​的 Fr21 ​透明​精华瓶",
      copy: [
        "水分​安瓶​精华，​透明滴​管瓶装。",
        "午后​的阳光​穿过​透明​瓶身，​落在​美容院​的台面​上。​一起​近看 ​Fr21 水分​安瓶​精华。",
        "午后​阳光里​的透明瓶。​你会​怎么​形容​这抹​浅蓝？",
      ],
    },
  },
  {
    id: 4, day: 23, channel: "wechat",
    en: {
      name: "Hydrating Essence Cream", alt: "A frosted Fr21 cream jar with a white lid",
      copy: [
        "Hydrating Essence Cream comes in a 50 g jar.",
        "Before the first appointment, a frosted jar sits ready on the treatment bed. A closer look at the Fr21 Hydrating Essence Cream.",
        "A frosted jar before the first appointment. What would you like to see from our treatment room next?",
      ],
    },
    zh: {
      name: "沁润​保湿​精华霜", alt: "白盖​磨砂​的 Fr21​ 面​霜罐",
      copy: [
        "沁润​保湿​精华霜，​50 克​罐装。",
        "第一​位客人​到店前，​磨砂面​霜罐​已经​摆上​护理台。​一起​近看 ​Fr21 沁润​保湿​精华霜。",
        "第一​位客人​到店前​的一​罐面霜。​下次​想看​护理室​里的​什么？",
      ],
    },
  },
] as const;

export type Sample = typeof samples[number];

export function dateLabel(post: Sample, lang: Language) {
  const channel = post.channel === "wechat"
    ? (lang === "zh" ? "微信" : "WeChat")
    : (lang === "zh" ? "小红书" : "Xiaohongshu");
  return lang === "zh" ? [`12 月 ${post.day} 日`, channel] : [`Dec ${post.day}`, channel];
}

export const labels = {
  en: {
    demo: "Demo · Real product photos, sample posts", reset: "Reset", calendar: "Publishing calendar", month: "December 2026",
    client: "Client", vendor: "Vendor desk", images: "Images", copy: "Copy", approve: "Approve",
    changes: "Suggest changes", approved: "Approved", review: "Awaiting review", revise: "Changes requested",
    pending: "Awaiting vendor confirmation", open: "Open vendor desk", confirm: "Confirm for client review",
    hidden: "The client can only see the last confirmed version.", ai: "AI draft", confirmed: "Vendor confirmed",
    compare: "Compare with v1", hide: "Hide v1", board: "Post comments", add: "Add a comment", save: "Add",
    sample: "Sample feedback", apply: "Request revision", cancel: "Cancel", original: "Original", latest: "Latest",
    first: "Describe the scene in the salon.", shorter: "Make it shorter and end with a question.",
    design: "Use a closer crop and move the name to the bottom.", manual: "Please prepare another option.",
    wait: "The vendor has a new image ready.", show: "View revision", sent: "Feedback saved for the vendor.",
    caption: "Salon collection", start: "Open a post to review it.", local: "Changes stay in this demo.",
  },
  zh: {
    demo: "交互​演示 · 实拍​产品图，⁠示例​帖子", reset: "重置", calendar: "发布日历", month: "2026 年​ 12 月",
    client: "甲方", vendor: "乙方​工作台", images: "图片", copy: "文案", approve: "通过",
    changes: "有修改​建议", approved: "已通过", review: "待审核", revise: "已提修​改建议",
    pending: "等待乙​方确认", open: "进入​乙方​工作台", confirm: "确认​并交给​甲方​审核",
    hidden: "甲方​只能​看到​上一​次确认​的版本。", ai: "AI 草稿", confirmed: "乙方​已确认",
    compare: "对比 ​v1", hide: "收起​ ​v1", board: "本篇留言", add: "写一​条留言", save: "添加",
    sample: "示例意见", apply: "提出修改", cancel: "取消", original: "初稿", latest: "最新版",
    first: "请描述​一下​美容院​里的​场景。", shorter: "请精简​文字，​结尾​用问句。",
    design: "请拉近​画面，​把名称移​到底部。", manual: "请再​提供​一个​方案。",
    wait: "乙方​已准备​好新​版图片。", show: "查看改稿", sent: "已为​乙方​保留​修改意见。",
    caption: "院线系列", start: "选择​一篇​帖子​开始​审核。", local: "所有​操作仅​在本次​演示​中生效。",
  },
} as const;
