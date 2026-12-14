import type { Language } from "./story";

export const samples = [
  {
    id: 1, day: 16, channel: "rednote",
    en: {
      name: "Tideglass Ampoules", alt: "Three green glass serum bottles on stone",
      copy: [
        "Tideglass serum comes in a trio of glass ampoules.",
        "Morning light, three green bottles. A closer look at the Tideglass serum trio on the salon shelf.",
        "Three green bottles in the morning light. Which catches your eye first?",
      ],
    },
    zh: {
      name: "潮汐​安瓶​精华", alt: "石台​上的​三瓶​浅绿色​安瓶精华",
      copy: [
        "潮汐​安瓶​精华，​三瓶​一组，​玻璃​瓶装。",
        "清晨​的光落​在三​只浅​绿色​玻璃​瓶上。​一起​看看​美容院​陈列架​上的​潮汐​安瓶​精华。",
        "晨光里​的三​只浅绿​安瓶，​哪一​只最​先吸引​了你？",
      ],
    },
  },
  {
    id: 2, day: 18, channel: "wechat",
    en: {
      name: "Blue Hour Sheet Mask", alt: "Blue sheet mask sachets arranged in a fan",
      copy: [
        "Introducing our Blue Hour sheet masks in individual sachets.",
        "At the end of a salon day, a fan of soft blue sachets sits ready for tomorrow. Meet the Blue Hour sheet mask.",
        "Blue Hour on the salon shelf. How do you wind down at the end of the day?",
      ],
    },
    zh: {
      name: "蓝调时​分面膜", alt: "扇形​摆放​的蓝色​独立​包装​面膜",
      copy: [
        "蓝调时​分片​状面膜，​独立​包装。",
        "美容院​打烊前，​把浅​蓝色​的面膜​一片​片排成​扇形，​为明天​做好​准备。​这是​我们​的蓝调时​分面膜。",
        "货架​上的​蓝调时​分面​膜已​摆好。​忙完​一天，​你会​怎样​放松？",
      ],
    },
  },
  {
    id: 3, day: 21, channel: "rednote",
    en: {
      name: "Petal Mist Toner", alt: "A pink toner bottle with a pump",
      copy: [
        "Petal Mist is a pink toner in a pump bottle.",
        "A blush of pink on the salon counter. The afternoon sun shines through a bottle of Petal Mist toner.",
        "Petal Mist in the afternoon sun. What colour would you call this shade of pink?",
      ],
    },
    zh: {
      name: "花雾柔肤水", alt: "带按​压泵​的粉色​柔肤水",
      copy: [
        "花雾柔​肤水，​粉色​水体，​按压​泵瓶装。",
        "午后​阳光​穿过​花雾​柔肤水​的瓶身，​在美容院​的台面​上投下​一抹​粉色。",
        "午后​的花雾​柔肤水。​你会​给这​抹粉色​取什么​名字？",
      ],
    },
  },
  {
    id: 4, day: 23, channel: "wechat",
    en: {
      name: "Dune Modelling Mask", alt: "An open jar of mask powder with a wooden scoop",
      copy: [
        "Dune is a modelling mask powder in a jar.",
        "Before the first appointment, a wooden scoop rests beside an open jar of Dune. A close look at the fine modelling mask powder.",
        "A wooden scoop and a jar of Dune. What would you like to see from our treatment room next?",
      ],
    },
    zh: {
      name: "沙丘软膜粉", alt: "一罐​打开​的软膜粉​和木勺",
      copy: [
        "沙丘软​膜粉，​罐装。",
        "第一​位客人​到店前，​木勺​和打开​的沙丘​软膜粉​已经​摆上​了护理台。​凑近​看看​细腻​的粉末。",
        "一把​木勺，​一罐​沙丘软​膜粉。​下次​想看​护理室​里的​什么？",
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
    demo: "Demo · Fictional data", reset: "Reset", calendar: "Publishing calendar", month: "December 2026",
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
    demo: "交互​演示 · 虚构​数据", reset: "重置", calendar: "发布日历", month: "2026 年​ 12 月",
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
