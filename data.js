/**
 * AI 视频竞品每日功能监控 —— 数据文件
 * 数据驱动：每日新增更新条目只需在下方 updates 数组顶部追加一条记录，无需改动 index.html。
 * 条目字段：competitor(竞品id) / date(YYYY-MM-DD) / title / details(功能点列表) / type(新功能|模型更新|产品升级|修复) / source / sourceName
 * 竞品 id：deevid / tapnow / libtv / higgsfield / xyq / runway / pika / kling / luma / vidu / jimeng / hailuo / sora / pixverse / runninghub / openart / pollo / updream / oiioii / rhtv / elser / pexo / shotlab / ltxstudio / skyreels / storyboarder
 */
window.COMPETITOR_DATA = {
  "site": {
    "title": "AI 视频竞品每日功能监控",
    "subtitle": "产品视角 · 每日追踪 DeeVid / TapNow / LibTV / Higgsfield / 小云雀AI / Runway / Pika / 可灵Kling / Luma / Vidu / 即梦AI / 海螺AI / Sora / PixVerse / RunningHub / RHTV / OpenArt / Pollo AI / Updream / OiiOii / Elser.AI / Pexo / Shotlab / LTX Studio / SkyReels / Storyboarder 的功能动态",
    "updated": "2026-12-26"
  },
  "competitors": [
    {
      "id": "hiapi",
      "name": "HiAPI",
      "url": "https://hiapi.ai/",
      "tagline": "提供多家图像和视频生成模型的统一 API。"
    },
    {
      "id": "ideogram",
      "name": "Ideogram",
      "url": "https://ideogram.ai/",
      "tagline": "提供图像生成、局部编辑和开发者 API。"
    },
    {
      "id": "nightcafe",
      "name": "NightCafe",
      "url": "https://nightcafe.studio/",
      "tagline": "AI 图片生成和编辑平台，提供多家模型的文生图与参考图编辑。"
    },
    {
      "id": "pixeldojo",
      "name": "PixelDojo",
      "url": "https://pixeldojo.ai/",
      "tagline": "集成多款图片和视频模型的生成、编辑与延长平台。"
    },
    {
      "id": "deevid",
      "name": "DeeVid",
      "url": "https://deevid.ai/",
      "tagline": "一站式 AI 导演平台：从文本、照片、视频到音频，全格式即提示词，覆盖视频、图像、数字人、语音与音乐创作，Agent + Canvas + Editor 一条龙。"
    },
    {
      "id": "tapnow",
      "name": "TapNow",
      "url": "https://www.tapnow.ai/",
      "tagline": "影视级全链路 AI 视觉创作引擎：以 Tapflow 节点式无限画布为核心，集成多模型，打通创意脚本、分镜、图像、视频、配音字幕到成片导出的完整工作流。"
    },
    {
      "id": "libtv",
      "name": "LibTV",
      "url": "https://www.liblib.art/",
      "tagline": "LiblibAI（哩布哩布AI）推出的一站式 AI 影视创作平台：以「无限画布 + 节点式工作流」为基础，面向 AI 短剧与专业影视团队，剧本、分镜、镜头、剪辑全环节结构化。"
    },
    {
      "id": "higgsfield",
      "name": "Higgsfield",
      "url": "https://higgsfield.ai/",
      "tagline": "全链路 AI 视频生成平台：以 Cinema Studio 为核心，整合 30+ 视频/图像模型，面向影视级广告与爆款短视频创作，从提示词到成片仅需一键。"
    },
    {
      "id": "xyq",
      "name": "小云雀AI",
      "url": "https://xyq.jianying.com/",
      "tagline": "抖音（字节跳动剪映团队）旗下的内容创作 Agent：围绕「一起创作好故事」，覆盖剧本、角色、场景、调度、后期全链路，从生成工具升级为专业创作平台。"
    },
    {
      "id": "runway",
      "name": "Runway",
      "url": "https://runway.com/",
      "tagline": "全栈 AI 视频创作平台：Gen-4.5 原生 4K 与原生音频、Aleph 2.0 视频编辑、Agent 2.0 全流程制作管线，从提示词到成片的一体化生产平台。"
    },
    {
      "id": "pika",
      "name": "Pika",
      "url": "https://pika.art/",
      "tagline": "面向创作者的 AI 创意平台：多模型聚合（Seedance 2.5 / Pika 2.5 / GPT Image 2.5 等），PikaStream 实时视频聊天 + Pikaffects 创意特效，主打快速、低价、效果丰富的社交视频。"
    },
    {
      "id": "kling",
      "name": "可灵 Kling",
      "url": "https://klingai.com/",
      "tagline": "快手旗下 AI 视频与图片生成平台：可灵 3.0 系列 All-in-One 全模态模型，原生 4K 直出、动作控制、多语言方言原生音频，重塑 AI 叙事标准。"
    },
    {
      "id": "luma",
      "name": "Luma Dream Machine",
      "url": "https://lumalabs.ai/dream-machine",
      "tagline": "物理级 AI 视频生成平台：Ray 系列模型原生 1080p/4K、3D 一致性与真实物理模拟，被称为「摄影师的偏爱」，面向独立电影人、游戏开发者与高端广告。"
    },
    {
      "id": "vidu",
      "name": "Vidu",
      "url": "https://www.vidu.com/",
      "tagline": "生数科技旗下 AI 视频平台：Q3 首个 16 秒原生音视频模型、S1/S2 实时交互模型，从「生成一段内容」迈向「持续互动」的实时视频生成。"
    },
    {
      "id": "jimeng",
      "name": "即梦AI",
      "url": "https://jimeng.jianying.com/",
      "tagline": "字节跳动旗下 AI 创作平台：Seedance 2.5 原生直出 30 秒视频、50 个全模态参考素材、精准时间戳控制，Maya/Blender 插件直连影视工业流程。"
    },
    {
      "id": "hailuo",
      "name": "海螺AI (MiniMax Hailuo)",
      "url": "https://hailuoai.com/",
      "tagline": "MiniMax 旗下全模态视频生成：H3（海螺 3.0）原生 2K + 一次生成声画同步、Omni-Reference 系统、开源权重，从画面到声音单次完成。"
    },
    {
      "id": "sora",
      "name": "Sora (OpenAI)",
      "url": "https://sora.com/",
      "tagline": "OpenAI 视频生成模型：Sora 2 物理更精准、更真实、更可控，同步对白与音效，融入 ChatGPT 生态，成为 AI 视频领域的标杆之一。"
    },
    {
      "id": "pixverse",
      "name": "PixVerse",
      "url": "https://pixverse.ai/",
      "tagline": "全球 AI 视频生成平台：V6 电影级镜头控制、原生音频与多镜头引擎，从创作工具升级为专业视频制作平台，CLI 支持开发者与智能体工作流。"
    },
    {
      "id": "runninghub",
      "name": "RunningHub",
      "url": "https://www.runninghub.cn/",
      "tagline": "海马云旗下原生 AI 智能体驱动的内容创作平台：中国最大 ComfyUI 云平台升级为全能创作平台，无限画布 + 模型/工作流/应用 API，聚合 Seedance 2.5、MiniMax H3、Wan 3.0 等满血模型。"
    },
    {
      "id": "openart",
      "name": "OpenArt",
      "url": "https://openart.ai/",
      "tagline": "AI Creator Studio：集图像与视频生成、编辑于一体，内置 Smart Shot、Dub Video、Lip-Sync、VFX 等创作工具，聚合 Seedance 2.5、GPT Image 2.5、Flux 3 等模型。"
    },
    {
      "id": "pollo",
      "name": "Pollo AI",
      "url": "https://pollo.ai/",
      "tagline": "AI 视频/图片生成聚合平台（深圳九瓴科技）：聚合 Kling、Runway、Veo、Stable Diffusion 等模型，支持文生视频、图生视频、角色一致性、AI 动画与 8K 输出，定位「AI 版剪映」；2025 年 12 月获高成资本领投 1400 万美元种子轮。"
    },
    {
      "id": "updream",
      "name": "Updream",
      "url": "https://www.updream.cn/",
      "tagline": "AI 视频创作助手：画布式创作 + 官方技能体系，覆盖剧本策划、分镜设计、美术资产与 Seedance 2.5 提示词优化，Previs Studio 3D 预演工作流直连主流视频模型。"
    },
    {
      "id": "oiioii",
      "name": "OiiOii",
      "url": "https://www.oiioii.tv/",
      "tagline": "专业动画创作 Agent 平台（.ai / .tv 双域名）：艺术总监、编剧、角色设计师等 7 大智能体模拟专业团队全流程协作，智能画布 + 拉片复刻 + Skill 库，零基础做动画。"
    },
    {
      "id": "rhtv",
      "name": "RHTV",
      "url": "https://www.runninghub.cn/",
      "tagline": "RunningHub 原生 AI 智能体全能内容创作平台：无限画布内嵌原生智能体，自然语言驱动脚本、分镜到成片全流程，节点透明可控，全量接入 RunningHub 生态模型与节点。"
    },
    {
      "id": "elser",
      "name": "Elser.AI",
      "url": "https://www.elser.ai/",
      "tagline": "多模型 AI 视频生成平台：聚合 Seedance 2 Fast、Veo 3.1、Kling 等主流视频模型，支持 7 层提示词公式与多语言口型同步，面向快速迭代与量产内容管线。"
    },
    {
      "id": "pexo",
      "name": "Pexo",
      "url": "https://pexo.ai/",
      "tagline": "AI Video Agent：以对话方式把想法变成可发布视频，支持文本/图片/URL/音频/脚本多入口，智能路由 Midjourney/Flux 与 10+ 视频模型，自动完成配音、配乐与成片。"
    },
    {
      "id": "shotlab",
      "name": "Shotlab",
      "url": "https://aigc.xinpianchang.com/",
      "tagline": "新片场旗下 AI 创作平台：AI 视频/图片/音乐一站式创作，全面接入 Seedance 2.5（30 秒原生直出、50 全模态素材），面向短剧、电商与影视专业创作场景。"
    },
    {
      "id": "ltxstudio",
      "name": "LTX Studio",
      "url": "https://ltx.studio/",
      "tagline": "Lightricks 旗下电影级 AI 创作平台：LTX-2.5 基础模型 4K 原生长视频，Canvas 协作画布 + Flows 节点式工作流 + Video to Video 控制，面向专业影视制作。"
    },
    {
      "id": "skyreels",
      "name": "SkyReels",
      "url": "https://www.skyreels.ai/",
      "tagline": "昆仑万维 AI 视频平台：SkyReels-V4 音画一体双流架构 + 全模态强化学习，Artificial Analysis 带音频文生/图生视频榜单全球第一，支持数字人、多语言与 Omni Reference。"
    },
    {
      "id": "storyboarder",
      "name": "Storyboarder",
      "url": "https://storyboarder.ai/",
      "tagline": "AI 故事板生成器：从剧本到分镜、镜头列表、动画预览（Animatic）与 Pitch Deck 全流程自动生成，3D Camera Angle Control 精准控制机位。"
    },
    {
      "id": "sand-ai",
      "name": "Sand.ai",
      "url": "https://sand.ai/",
      "tagline": ""
    },
    {
      "id": "movieflow",
      "name": "MovieFlow",
      "url": "https://movieflow.ai/",
      "tagline": ""
    }
  ],
  "updates": [
    {
      "competitor": "pixeldojo",
      "date": "2026-12-25",
      "title": "Pixel Dojo 接入 Gemini Omni Flash 1.2 视频模型",
      "details": [
        "支持首尾帧、参考图像/片段、编辑或延展视频",
        "支持原生音频生成，分辨率从 360p 草稿到 4K",
        "适合社交短片、照片动画、片段延展与带声视频编辑"
      ],
      "type": "模型更新",
      "source": "https://pixeldojo.ai/guides/google-gemini-omni-flash",
      "sourceName": "PixelDojo 官网"
    },
    {
      "competitor": "movieflow",
      "date": "2026-12-24",
      "title": "MovieFlow 模型菜单提供 Seedance 2.6 Flash",
      "details": [
        "Seedance 2.6 Flash 出现在 MovieFlow 模型菜单",
        "支持 1080p/720p 快速生成选项",
        "适用于草稿、覆盖和社交剪辑"
      ],
      "type": "模型更新",
      "source": "https://movieflow.ai/blog/seedance-2-6-flash-use-cases-workflows-movieflow-2026",
      "sourceName": "MovieFlow 官网"
    },
    {
      "competitor": "movieflow",
      "date": "2026-12-24",
      "title": "MovieFlow 平台接入 Seedance 2.6 Flash 视频模型",
      "details": [
        "平台提供 Seedance 2.6 Flash 视频模型",
        "支持 1080p 和 720p"
      ],
      "type": "模型更新",
      "source": "https://movieflow.ai/blog/seedance-2-6-flash-movieflow-what-it-is-how-to-use-2026",
      "sourceName": "MovieFlow 官网"
    },
    {
      "competitor": "movieflow",
      "date": "2026-12-24",
      "title": "MovieFlow 上线 MovieFlow-3.0 视频模型",
      "details": [
        "MovieFlow-3.0 位于公开模型列表",
        "可作为视频模型用于短片制作"
      ],
      "type": "模型更新",
      "source": "https://movieflow.ai/blog/movieflow-3-0-what-it-is-how-to-use-2026",
      "sourceName": "MovieFlow 官网"
    },
    {
      "competitor": "movieflow",
      "date": "2026-12-24",
      "title": "MovieFlow 六个模型支持最长 30 秒单片段",
      "details": [
        "六个模型现可生成单条最长 30 秒片段",
        "适用于长镜头创作"
      ],
      "type": "新功能",
      "source": "https://movieflow.ai/blog/30-second-ai-video-clips-seedance-wan-movieflow-2026",
      "sourceName": "MovieFlow 官网"
    },
    {
      "competitor": "movieflow",
      "date": "2026-12-24",
      "title": "MovieFlow Agent 接入 Claude Opus 5.6 与 Sonnet 5.6",
      "details": [
        "MovieFlow Agent 中可选 Claude Opus 5.6 和 Sonnet 5.6",
        "可按制作步骤选择 thinking mode",
        "用于影片制作与渲染前流程"
      ],
      "type": "模型更新",
      "source": "https://movieflow.ai/blog/claude-opus-5-6-sonnet-5-6-movieflow-agent-film-guide-2026",
      "sourceName": "MovieFlow 官网"
    },
    {
      "competitor": "movieflow",
      "date": "2026-12-24",
      "title": "MovieFlow 接入 GPT Image 2.6 Flare 与 Sunburst",
      "details": [
        "平台接入 GPT Image 2.6 Flare 与 Sunburst",
        "用于准备角色图片和首帧",
        "涉及尺寸设置与小修"
      ],
      "type": "模型更新",
      "source": "https://movieflow.ai/blog/gpt-image-2-6-flare-sunburst-character-first-frames-2026",
      "sourceName": "MovieFlow 官网"
    },
    {
      "competitor": "movieflow",
      "date": "2026-12-24",
      "title": "MovieFlow 提供 HappyWan Prime 与 45 秒镜头",
      "details": [
        "MovieFlow 提供 HappyWan Prime",
        "包含多种模式",
        "支持 45 秒镜头"
      ],
      "type": "模型更新",
      "source": "https://movieflow.ai/blog/happywan-prime-vs-happywan-modes-45-second-shots-2026",
      "sourceName": "MovieFlow 官网"
    },
    {
      "competitor": "movieflow",
      "date": "2026-12-24",
      "title": "MovieFlow 推出 MCP 连接 AI 助手创建视频",
      "details": [
        "通过 MCP 连接 MovieFlow 与 AI 助手",
        "可连接 Claude、Codex、Cursor 或 WorkBuddy",
        "可在 AI 助手中创建 AI 视频"
      ],
      "type": "新功能",
      "source": "https://movieflow.ai/blog/movieflow-mcp-claude-codex-cursor-create-ai-video-chat-2026",
      "sourceName": "MovieFlow 官网"
    },
    {
      "competitor": "movieflow",
      "date": "2026-12-24",
      "title": "MovieFlow 接入 Seedance 2.6 视频模型",
      "details": [
        "Seedance 2.6 加入 MovieFlow 公开模型菜单",
        "支持 720p、1080p 和 4K 输出"
      ],
      "type": "模型更新",
      "source": "https://movieflow.ai/blog/seedance-2-6-movieflow-what-it-is-how-to-use-2026",
      "sourceName": "MovieFlow 官网"
    },
    {
      "competitor": "hiapi",
      "date": "2026-12-24",
      "title": "HiAPI 接入 Seedance 2.6 Flash 视频模型",
      "details": [
        "支持文生视频、图生视频和参考生视频",
        "支持 480p/720p/1080p、4–30 秒及同步音频",
        "参考生视频可用图像、视频、音频参考，并支持编辑与延长模式"
      ],
      "type": "模型更新",
      "source": "https://hiapi.ai/en/changelog",
      "sourceName": "HiAPI 官网"
    },
    {
      "competitor": "pixeldojo",
      "date": "2026-12-24",
      "title": "PixelDojo 图像/视频模型页新增快捷切换模型",
      "details": [
        "图像和视频模型页可在设置旁查看并切换模型",
        "切换模型后保留当前提示词"
      ],
      "type": "新功能",
      "source": "https://pixeldojo.ai/changelog/2026-12",
      "sourceName": "PixelDojo 官网"
    },
    {
      "competitor": "pixeldojo",
      "date": "2026-12-22",
      "title": "PixelDojo 平台接入 Seedance 2.6 Flash，并支持在 Dify 工作流生成图像/视频",
      "details": [
        "Seedance 2.6 Flash 上线，定位快速动作视频生成",
        "支持提示词、照片或最多10张参考图，视频最长30秒、带声音、720p/1080p",
        "Dify Marketplace 可安装 PixelDojo 与 Pixel Router，在工作流中生成图像和视频"
      ],
      "type": "模型更新",
      "source": "https://pixeldojo.ai/changelog/2026-12",
      "sourceName": "PixelDojo 官网"
    },
    {
      "competitor": "luma",
      "date": "2026-12-21",
      "title": "Luma 推出 Luma Build 创意应用商店",
      "details": [
        "Luma 发布 Luma Build",
        "定位为面向创意者的应用商店"
      ],
      "type": "产品升级",
      "source": "https://lumalabs.ai/news/introducing-luma-build",
      "sourceName": "Luma Dream Machine 官网"
    },
    {
      "competitor": "higgsfield",
      "date": "2026-12-19",
      "title": "Higgsfield 发布 Anime Studio",
      "details": [
        "支持从脚本、漫画或想法生成3–45秒带声音动漫场景",
        "提供动漫角色、场景、道具图像模式，支持1K/2K/4K",
        "支持480p/1080p视频、30+画风、节奏与日语/英语配音"
      ],
      "type": "新功能",
      "source": "https://higgsfield.ai/creator-hub/changelog",
      "sourceName": "Higgsfield 官网"
    },
    {
      "competitor": "hiapi",
      "date": "2026-12-19",
      "title": "HiAPI 接入多款视频与图像新模型",
      "details": [
        "平台接入 happywan-prime 视频续写、参考生视频、图生视频",
        "平台接入 Muse Image 2.0 与 Muse Video 2.0 多端点",
        "平台接入 Seedance 2.6 文生视频、图生视频、参考生视频"
      ],
      "type": "模型更新",
      "source": "https://hiapi.ai/en/changelog",
      "sourceName": "HiAPI 官网"
    },
    {
      "competitor": "pixeldojo",
      "date": "2026-12-17",
      "title": "Muse Image 2 与 Muse Video 2 发布，参考图支持原位替换",
      "details": [
        "新增 Muse Video 2，可生成4至30秒带对话和声音的完整场景。",
        "新增 Muse Image 2，约15秒生成2K写实图像，并支持最多10张照片保持一致编辑。",
        "多个视频和图像页面的参考照片新增 Replace 按钮，可原位替换且保留编号和提示词。"
      ],
      "type": "模型更新",
      "source": "https://pixeldojo.ai/changelog/2026-12",
      "sourceName": "PixelDojo 官网"
    },
    {
      "competitor": "hiapi",
      "date": "2026-12-16",
      "title": "HiAPI 接入 Gemini Omni 1.2 视频编辑模型",
      "details": [
        "平台接入 gemini-omni-1.2-flash/video-edit。",
        "支持对最长 15 秒、最大 64 MB 的公共 HTTPS 视频进行提示词引导编辑。",
        "可选 1–10 张参考图，输出保持源片段时长与构图并支持多分辨率。"
      ],
      "type": "模型更新",
      "source": "https://hiapi.ai/en/changelog",
      "sourceName": "HiAPI 官网"
    },
    {
      "competitor": "pixeldojo",
      "date": "2026-12-16",
      "title": "PixelDojo 发布 P-Image-2 图像模型与 Copy Motion 视频功能",
      "details": [
        "P-Image-2 约 10 秒生成图像，支持最多 10 张照片的一致性编辑和 Max 复检。",
        "Copy Motion 可用一张照片将视频人物替换为用户，保留动作、镜头与声音。",
        "Copy Motion 提供模板，并支持上传 2–30 秒自选片段及 480p/720p/Fast 质量。"
      ],
      "type": "新功能",
      "source": "https://pixeldojo.ai/changelog/2026-12",
      "sourceName": "PixelDojo 官网"
    },
    {
      "competitor": "pixverse",
      "date": "2026-12-16",
      "title": "PixVerse ChatGPT 插件升级接入 V7",
      "details": [
        "ChatGPT 用户可在同一聊天中构思、生成视频并进行基础编辑。",
        "视频生成使用 PixVerse 最新 V7 模型。"
      ],
      "type": "产品升级",
      "source": "https://pixverse.ai/en/blog/pixverse-upgrades-chatgpt-plugin-with-v7",
      "sourceName": "PixVerse 官网"
    },
    {
      "competitor": "hiapi",
      "date": "2026-12-15",
      "title": "hiapi 接入 Kling 4.5 Preview",
      "details": [
        "支持文生视频与图生视频",
        "图生视频可输入首帧、可选尾帧图及提示词",
        "生成时长3–45秒，默认1080p"
      ],
      "type": "模型更新",
      "source": "https://hiapi.ai/en/changelog",
      "sourceName": "HiAPI 官网"
    },
    {
      "competitor": "pixeldojo",
      "date": "2026-12-15",
      "title": "pixeldojo 接入 PixVerse V7",
      "details": [
        "支持最长60秒单镜头并带声音",
        "支持文生/图生视频，最高2K",
        "可添加图片、视频和音频参考"
      ],
      "type": "模型更新",
      "source": "https://pixeldojo.ai/changelog/2026-12",
      "sourceName": "PixelDojo 官网"
    },
    {
      "competitor": "pixverse",
      "date": "2026-12-15",
      "title": "PixVerse 发布 V7 视频模型",
      "details": [
        "面向专业视频制作的前沿AI视频模型",
        "宣称速度更快、精度更高、成本更低",
        "称在Artificial Analysis文生视频第一、图生视频并列第一"
      ],
      "type": "模型更新",
      "source": "https://pixverse.ai/en/blog/pixverse-unveils-v7",
      "sourceName": "PixVerse 官网"
    },
    {
      "competitor": "hiapi",
      "date": "2026-12-14",
      "title": "Nano Banana 3 新增图层拆分、放大与抠图能力",
      "details": [
        "Nano Banana 3 新增图层拆分、放大和抠图三条能力路线。",
        "图层拆分可输出 3–6 层，背景计为一层。",
        "抠图将每个对象输出为透明 PNG。"
      ],
      "type": "新功能",
      "source": "https://hiapi.ai/en/changelog",
      "sourceName": "HiAPI 官网"
    },
    {
      "competitor": "pixeldojo",
      "date": "2026-12-14",
      "title": "PixelDojo 平台接入 Kling 4.5 Preview 与 Ideogram 4.6，并扩展视频生成能力",
      "details": [
        "平台接入 Kling 4.5 Preview，支持一次生成最长 45 秒带对白和声音的视频。",
        "视频可先以 480p 草稿测试，再渲染 1080p；支持用图片作为首帧、尾帧或两端。",
        "Character Studio 新场景可选 Ideogram 4.6，适合海报、封面和含文字镜头。"
      ],
      "type": "模型更新",
      "source": "https://pixeldojo.ai/changelog/2026-12",
      "sourceName": "PixelDojo 官网"
    },
    {
      "competitor": "pixeldojo",
      "date": "2026-12-13",
      "title": "PixelDojo 推出 Shot Builder 并新增音乐视频生成",
      "details": [
        "Shot Builder 支持选择 Seedream 5.5、Nano Banana 3、FLUX 3.1 Image、MiniMax H3 Image、Seedream 5 Flash 渲染镜头。",
        "平台接入上述图像模型，并新增 Seedream 5 Flash，单镜头消耗半个积分。",
        "可将已保存歌曲一键转为音乐视频。"
      ],
      "type": "新功能",
      "source": "https://pixeldojo.ai/changelog/2026-12",
      "sourceName": "PixelDojo 官网"
    },
    {
      "competitor": "hiapi",
      "date": "2026-12-11",
      "title": "Hiapi 平台接入 FLUX 3.1 Video 视频模型",
      "details": [
        "标准版和快速版各提供三种视频生成模式",
        "支持文生视频、单图起始帧及多模态参考生成",
        "新增六种生成路线"
      ],
      "type": "模型更新",
      "source": "https://hiapi.ai/en/changelog",
      "sourceName": "HiAPI 官网"
    },
    {
      "competitor": "pixeldojo",
      "date": "2026-12-11",
      "title": "PixelDojo 升级图像/视频编辑与历史记录功能",
      "details": [
        "新增图像编辑器，支持裁剪、绘画、加图层、放大与应用效果",
        "顶部菜单调整为图像、视频、编辑、工作室和更多",
        "图像/视频页历史记录可按当前模型或全部模型查看"
      ],
      "type": "产品升级",
      "source": "https://pixeldojo.ai/changelog/2026-12",
      "sourceName": "PixelDojo 官网"
    },
    {
      "competitor": "higgsfield",
      "date": "2026-12-10",
      "title": "Higgsfield 推出 Musical Cards 视频卡片工具",
      "details": [
        "可基于人物照片、姓名或事实生成带原创歌曲的短卡通视频",
        "支持20至120秒、9:16竖屏及可选歌词字幕",
        "提供多种音乐风格与场合主题，Web 和 Higgsfield MCP 可用"
      ],
      "type": "新功能",
      "source": "https://higgsfield.ai/creator-hub/changelog",
      "sourceName": "Higgsfield 官网"
    },
    {
      "competitor": "pixeldojo",
      "date": "2026-12-10",
      "title": "PixelDojo 新增图像编辑、图层编辑与视频工具升级",
      "details": [
        "图片新增全屏编辑器，支持描述修改、涂抹区域、修复文字、裁剪、放大和去背景",
        "支持将图片拆分为图层，逐层移动、缩放、旋转、隐藏、替换并合并",
        "Video Editor 更名为 Auto Edit，多个图像与视频工具采用新布局"
      ],
      "type": "新功能",
      "source": "https://pixeldojo.ai/changelog/2026-12",
      "sourceName": "PixelDojo 官网"
    },
    {
      "competitor": "hiapi",
      "date": "2026-12-09",
      "title": "HiAPI 接入 Nano Banana 3 与 MiniMax H3 Max",
      "details": [
        "平台接入 Google Nano Banana 3，支持文生图、参考图编辑及1K/2K/4K/8K输出",
        "平台接入 MiniMax H3 Max 参考视频生成模型",
        "Nano Banana 3 支持透明背景 PNG 输出"
      ],
      "type": "模型更新",
      "source": "https://hiapi.ai/en/changelog",
      "sourceName": "HiAPI 官网"
    },
    {
      "competitor": "pixeldojo",
      "date": "2026-12-09",
      "title": "Pixel Dojo 接入 FLUX 3.1 Video",
      "details": [
        "支持文本或起始图生成带声音视频，最长20秒、最高4K",
        "可添加最多8个照片、视频或音频参考引导镜头",
        "支持视频重绘/编辑，并提供 Fast 与 Quality 模式"
      ],
      "type": "模型更新",
      "source": "https://pixeldojo.ai/changelog/2026-12",
      "sourceName": "PixelDojo 官网"
    },
    {
      "competitor": "pixeldojo",
      "date": "2026-12-07",
      "title": "PixelDojo 接入 HappyWan 视频模型",
      "details": [
        "平台接入 HappyWan（即 Black Falcon/Wan 4.0）视频模型。",
        "单次可生成最长 45 秒视频，包含剪辑、台词与音乐。",
        "支持最多 50 张图片、10 段视频、10 段音频，并可在多个工作室与移动端选用。"
      ],
      "type": "模型更新",
      "source": "https://pixeldojo.ai/changelog/2026-12",
      "sourceName": "PixelDojo 官网"
    },
    {
      "competitor": "higgsfield",
      "date": "2026-12-05",
      "title": "发布 Higgsfield Arena 视频模型排行榜",
      "details": [
        "提供公开视频模型排名",
        "基于盲测两两对比",
        "按镜头、表演、灯光等维度统计胜率"
      ],
      "type": "新功能",
      "source": "https://higgsfield.ai/creator-hub/changelog",
      "sourceName": "Higgsfield 官网"
    },
    {
      "competitor": "hiapi",
      "date": "2026-12-05",
      "title": "平台接入 FLUX 3.1 文生图模型",
      "details": [
        "新增 flux-3.1/text-to-image",
        "支持文本到图像生成",
        "标准价 $0.0429/图"
      ],
      "type": "模型更新",
      "source": "https://hiapi.ai/en/changelog",
      "sourceName": "HiAPI 官网"
    },
    {
      "competitor": "pixeldojo",
      "date": "2026-12-05",
      "title": "API 与连接器上线 MOSS-Image 和 P-Video Animate",
      "details": [
        "新增 MOSS-Image",
        "新增 P-Video Animate",
        "可通过 API 和连接器使用"
      ],
      "type": "新功能",
      "source": "https://pixeldojo.ai/changelog/2026-12",
      "sourceName": "PixelDojo 官网"
    },
    {
      "competitor": "hiapi",
      "date": "2026-12-04",
      "title": "HiAPI 上线 LTX 2.5 合成视频模型",
      "details": [
        "新增 ltx-2.5/compositing 视频生成模型，支持合成能力。",
        "新增 properties 与 x-hiapi-estimated-seconds 参数。"
      ],
      "type": "模型更新",
      "source": "https://hiapi.ai/en/changelog",
      "sourceName": "HiAPI 官网"
    },
    {
      "competitor": "pixeldojo",
      "date": "2026-12-04",
      "title": "PixelDojo 发布 FLUX 3.1 图像模型与 Shot Builder",
      "details": [
        "FLUX 3.1 Image 可生成最高 4K 照片级图像。",
        "支持一次编辑或合成最多 10 张照片、局部重绘、快速模式和 Web grounding。",
        "Shot Builder 提供 3D 舞台，可布置人物姿态、物体、相机与灯光并渲染画面。"
      ],
      "type": "新功能",
      "source": "https://pixeldojo.ai/changelog/2026-12",
      "sourceName": "PixelDojo 官网"
    },
    {
      "competitor": "hiapi",
      "date": "2026-12-03",
      "title": "HiAPI 接入 Midjourney Niji、混元图像3.0 并更新 Gemini Omni 路由",
      "details": [
        "平台接入 Midjourney Niji 图像生成模型，提供 niji 能力。",
        "平台接入腾讯混元图像3.0，提供文生图与指令编辑两条路线，支持宽高比预设、每请求1-4张图及可复现种子。",
        "gemini-omni-1.1-flash 请求已透明路由至 Gemini Omni 1.2 Flash，旧模型 ID 暂可继续使用，建议迁移至新 ID。"
      ],
      "type": "模型更新",
      "source": "https://hiapi.ai/en/changelog",
      "sourceName": "HiAPI 官网"
    },
    {
      "competitor": "pixeldojo",
      "date": "2026-12-03",
      "title": "PixelDojo Film Studio 场景编辑与音乐视频功能更新",
      "details": [
        "Film Studio 新增场景列表编辑，可拖动排序、在成片中新增或删除场景，并支持用自有视频作为新场景（最长30秒）。",
        "音乐视频新增 Duet（beta），支持两位歌手轮流演唱，各自段落单独拍摄。",
        "音乐视频时长上限从3分45秒提升至5分钟，并改进演出者服装在整片中的一致性。"
      ],
      "type": "新功能",
      "source": "https://pixeldojo.ai/changelog/2026-12",
      "sourceName": "PixelDojo 官网"
    },
    {
      "competitor": "pixeldojo",
      "date": "2026-12-01",
      "title": "Pixel Dojo 视频与图像创作功能升级",
      "details": [
        "音乐视频新增 12 种流派，可按流派布景、灯光和运镜拍摄，旧样式归入最接近流派。",
        "音乐视频支持整首歌拍摄，最长 3 分 45 秒，分段一镜到底、口型同步且人脸一致；拍摄前可确认并更换表演者和地点。",
        "平台为 Seedream 5.5 增加 Auto·3K 图像生成，Canvas 与 API 可用；Film Studio 可保存剧组，并可在成片后编辑场景重拍。"
      ],
      "type": "产品升级",
      "source": "https://pixeldojo.ai/changelog/2026-12",
      "sourceName": "PixelDojo 官网"
    },
    {
      "competitor": "pixeldojo",
      "date": "2026-11-30",
      "title": "平台接入 Seedream 5.5 模型",
      "details": [
        "新场景默认使用 Seedream 5.5",
        "视频功能支持使用 Seedream 5.5 保持角色一致"
      ],
      "type": "模型更新",
      "source": "https://pixeldojo.ai/changelog/2026-11",
      "sourceName": "PixelDojo 官网"
    },
    {
      "competitor": "pixeldojo",
      "date": "2026-11-29",
      "title": "PixelDojo 推出 Sensei 图像修复与特效延展功能",
      "details": [
        "可在 Sensei 中处理面部变化、手部异常等图像问题",
        "特效完成后可选择生成视频、尝试其他风格或更换场景",
        "Sensei 新增后续修改建议、语音输入及拍照/相册输入"
      ],
      "type": "新功能",
      "source": "https://pixeldojo.ai/changelog/2026-11",
      "sourceName": "PixelDojo 官网"
    },
    {
      "competitor": "hiapi",
      "date": "2026-11-27",
      "title": "HiAPI 新增 API 入口 api.hiapi.sh",
      "details": [
        "新入口可通过替换 base URL 使用，原有密钥、模型名和请求参数继续适用。",
        "从新入口提交的任务会返回 .sh 域名的结果链接。旧入口后续将下线，官方暂未给出日期。"
      ],
      "type": "产品升级",
      "source": "https://hiapi.ai/en/changelog",
      "sourceName": "HiAPI 官网"
    },
    {
      "competitor": "pixeldojo",
      "date": "2026-11-26",
      "title": "PixelDojo API 支持费用预估和同步取回结果",
      "details": [
        "生成前可用 dry_run 参数查看本次预计费用。",
        "可用 wait 参数在同一次请求里等待生成完成并取回文件。"
      ],
      "type": "新功能",
      "source": "https://pixeldojo.ai/changelog/2026-11",
      "sourceName": "PixelDojo 官网"
    },
    {
      "competitor": "hailuo",
      "date": "2026-11-26",
      "title": "MiniMax 公布 H3 视频和图像模型家族",
      "details": [
        "官方介绍了 H3、H3-Highspeed、H3-Lite，以及 H3-Image 和 H3-Image Highspeed 等不同档位。",
        "旗舰模型及部分扩展模型可通过 MiniMax 开放平台、MiniMax Code 等入口使用。"
      ],
      "type": "模型更新",
      "source": "https://www.minimax.io/blog/minimax-h3-family",
      "sourceName": "海螺AI (MiniMax Hailuo) 官网"
    },
    {
      "competitor": "hiapi",
      "date": "2026-11-26",
      "title": "HiAPI 平台接入 MAGI 2 视频生成模型",
      "details": [
        "新增文生视频、图生视频与参考生视频能力",
        "支持 4-30 秒、1080p MP4 输出",
        "默认生成对白、音效和环境声，可关闭"
      ],
      "type": "模型更新",
      "source": "https://hiapi.ai/en/changelog",
      "sourceName": "HiAPI 官网"
    },
    {
      "competitor": "luma",
      "date": "2026-11-25",
      "title": "Luma 上线品牌套件和角色库",
      "details": [
        "品牌套件可存 Logo、字体和产品素材，也可用网站链接生成初稿，再绑定到画板供后续生成使用。",
        "角色库可保存角色外观、服装和表情等参考，生成图片或视频时可在画板里用 @ 引用。"
      ],
      "type": "新功能",
      "source": "https://lumalabs.ai/news/brand-kit-character-library",
      "sourceName": "Luma Dream Machine 官网"
    },
    {
      "competitor": "hiapi",
      "date": "2026-11-25",
      "title": "HiAPI 接入 LTX 2.5、Kling 2.6 运动控制和视频编辑模型",
      "details": [
        "LTX 2.5 Pro 支持文生视频、图生视频和音频生视频，Fast 版新增音频生视频。",
        "Kling 2.6 运动控制支持用角色图和动作参考视频驱动角色。",
        "Wan 2.2 Animate 增加替换和动作迁移接口，Runway Aleph 2 与 BRIA VRMBG 3.0 分别用于视频编辑和背景移除。"
      ],
      "type": "模型更新",
      "source": "https://hiapi.ai/en/changelog",
      "sourceName": "HiAPI 官网"
    },
    {
      "competitor": "higgsfield",
      "date": "2026-11-25",
      "title": "Higgsfield 网页和 API 接入 MAGI-2",
      "details": [
        "支持生成 4–30 秒的 1080p 视频，可同步生成声音。",
        "可用图片、视频和音频做参考，也可指定首帧与可选尾帧。"
      ],
      "type": "模型更新",
      "source": "https://higgsfield.ai/blog/higgsfield-magi-2",
      "sourceName": "Higgsfield 官方博客"
    },
    {
      "competitor": "pixeldojo",
      "date": "2026-11-25",
      "title": "PixelDojo 新增镜头设置栏和整段视频字幕卡片",
      "details": [
        "图像和视频生成工具、Video Studio 与 Canvas 新增 Shot 栏，可选景别、镜头风格、光线和色彩。视频还可选运镜。",
        "Clipper 新增整段视频卡片模式，能在说到数字、重点句或列表时显示对应卡片。",
        "同日 PixelDojo 的 MAGI-2 新增多素材参考，可输入最多 10 张图片、5 段视频和 5 段音频。"
      ],
      "type": "产品升级",
      "source": "https://pixeldojo.ai/changelog/2026-11",
      "sourceName": "PixelDojo 官方更新日志"
    },
    {
      "competitor": "sand-ai",
      "date": "2026-11-24",
      "title": "Sand.ai 发布 480B 视频生成模型 MAGI-2",
      "details": [
        "最高支持生成 30 秒、1080p、25 fps 的同步音视频。",
        "支持最多 20 个图片、视频和音频参考素材，可控制镜头切换并编辑已有视频。"
      ],
      "type": "模型更新",
      "source": "https://sand.ai/blog/magi-2/",
      "sourceName": "Sand.ai 官方发布"
    },
    {
      "competitor": "pixeldojo",
      "date": "2026-11-24",
      "title": "PixelDojo 更新 Film Studio 的费用提示和重试扣费规则",
      "details": [
        "Film Studio 在按钮上显示生成费用，并在积分不足时提前提示。",
        "Film Studio 镜头及 Faceless Studio 渲染在断线后重复提交同一请求时，API 和连接器会复用已有结果并避免再次扣费。"
      ],
      "type": "产品升级",
      "source": "https://pixeldojo.ai/changelog/2026-11",
      "sourceName": "PixelDojo 官方更新日志"
    },
    {
      "competitor": "pixeldojo",
      "date": "2026-11-23",
      "title": "PixelDojo 重做 Change Camera Angle 镜头角度工具",
      "details": [
        "可分别调整虚拟机位的位置、高度和拍摄距离。"
      ],
      "type": "产品升级",
      "source": "https://pixeldojo.ai/changelog/2026-11",
      "sourceName": "PixelDojo 官方更新日志"
    },
    {
      "competitor": "pixeldojo",
      "date": "2026-11-23",
      "title": "PixelDojo Video Studio 新增提示词 Enhance 与 Refine",
      "details": [
        "视频工作室增加提示词优化入口，并保留原有的 @ 引用名称。"
      ],
      "type": "新功能",
      "source": "https://pixeldojo.ai/changelog/2026-11",
      "sourceName": "PixelDojo 官方更新日志"
    },
    {
      "competitor": "nightcafe",
      "date": "2026-11-23",
      "title": "NightCafe 上架 MiniMax H3 Image",
      "details": [
        "PRO 用户可用提示词生成图片，也可上传图片后用提示词编辑。"
      ],
      "type": "模型更新",
      "source": "https://help.nightcafe.studio/portal/en/kb/articles/minimax-h3-image-on-nightcafe",
      "sourceName": "NightCafe 官方帮助中心"
    },
    {
      "competitor": "nightcafe",
      "date": "2026-11-23",
      "title": "NightCafe 上架 Qwen Image 2.1 Turbo 和 Pro",
      "details": [
        "两个版本均支持文生图及参考图编辑，每次最多可使用 10 张参考图。"
      ],
      "type": "模型更新",
      "source": "https://help.nightcafe.studio/portal/en/kb/articles/qwen-image-2-1-on-nightcafe",
      "sourceName": "NightCafe 官方帮助中心"
    },
    {
      "competitor": "pixeldojo",
      "date": "2026-11-23",
      "title": "PixelDojo 为 Seedance 2.5、Kling 4.0 和 WAN 2.7 增加视频编辑入口",
      "details": [
        "Seedance 2.5 和 WAN 2.7 的生成页新增创建、编辑和延长标签，可灵 4.0 的生成页新增创建和编辑标签。"
      ],
      "type": "新功能",
      "source": "https://pixeldojo.ai/changelog/2026-11",
      "sourceName": "PixelDojo 官方更新日志"
    },
    {
      "competitor": "pixeldojo",
      "date": "2026-11-21",
      "title": "PixelDojo 恢复 HeyGen Avatar 和 Boogu Image Edit",
      "details": [
        "HeyGen Avatar 可将单张肖像与脚本或音频生成口播视频。Boogu 恢复上传图片后用文字编辑的入口。"
      ],
      "type": "产品升级",
      "source": "https://pixeldojo.ai/changelog/2026-11",
      "sourceName": "PixelDojo 官方更新日志"
    },
    {
      "competitor": "higgsfield",
      "date": "2026-11-20",
      "title": "Higgsfield 上线 Editing Room 视频编辑器",
      "details": [
        "在时间线上选中片段，可换人物、角度、地点、运镜或灯光，也可用画笔标出局部修改区域。",
        "多项编辑可叠加，支持分屏与原片对比后导出。"
      ],
      "type": "新功能",
      "source": "https://higgsfield.ai/creator-hub/changelog",
      "sourceName": "Higgsfield 官网"
    },
    {
      "competitor": "pixeldojo",
      "date": "2026-11-20",
      "title": "PixelDojo 上架 MOSS-Image 并开放图像 LoRA 训练",
      "details": [
        "支持为 Krea 2、MiniMax H3 Image 和 MOSS-Image 训练 LoRA。MiniMax H3 Image 和 MOSS-Image 出图时可叠加最多三个 LoRA。"
      ],
      "type": "新功能",
      "source": "https://pixeldojo.ai/changelog/2026-11",
      "sourceName": "PixelDojo 官方更新日志"
    },
    {
      "competitor": "runway",
      "date": "2026-11-20",
      "title": "Runway 上架 MiniMax H3 Image",
      "details": [
        "面向付费方案开放，最多支持 16 张参考图，可在设置里启用高速生成。"
      ],
      "type": "模型更新",
      "source": "https://runway.com/changelog",
      "sourceName": "Runway 官方更新日志"
    },
    {
      "competitor": "hiapi",
      "date": "2026-11-20",
      "title": "HiAPI 上架 Kling Image 4.0 API",
      "details": [
        "支持标准图、组图、网页长图和电商长图。标准图提供参考图和命名主体控制。"
      ],
      "type": "模型更新",
      "source": "https://hiapi.ai/en/changelog?category=model-launch",
      "sourceName": "HiAPI 官方更新日志"
    },
    {
      "competitor": "higgsfield",
      "date": "2026-11-20",
      "title": "Higgsfield MCP 新增 CIMD 客户端识别方式",
      "details": [
        "第三方客户端可使用客户端元数据文档进行身份识别。旧的 DCR 方式在过渡期内继续可用。"
      ],
      "type": "产品升级",
      "source": "https://higgsfield.ai/blog/higgsfield-mcp-moves-to-cimd",
      "sourceName": "Higgsfield 官方公告"
    },
    {
      "competitor": "higgsfield",
      "date": "2026-11-19",
      "title": "Higgsfield 接入 Ideogram 4.6 图像模型",
      "details": [
        "支持在上一版结果上继续修改颜色、材质或背景。",
        "单次最多用 5 张参考图，支持 2K 或原生 4K 输出。"
      ],
      "type": "模型更新",
      "source": "https://higgsfield.ai/creator-hub/changelog",
      "sourceName": "Higgsfield 官网"
    },
    {
      "competitor": "higgsfield",
      "date": "2026-11-19",
      "title": "Higgsfield 上线 Property Studio 户型图导览工具",
      "details": [
        "上传户型图后可自动识别房间，逐间生成布置并通过文字调整。",
        "可编辑分房间脚本，用预设声音、自录样本或已有录音配音，再生成导览视频。"
      ],
      "type": "新功能",
      "source": "https://higgsfield.ai/creator-hub/changelog",
      "sourceName": "Higgsfield 官网"
    },
    {
      "competitor": "ideogram",
      "date": "2026-11-19",
      "title": "Ideogram 发布 4.6 图像生成与编辑模型",
      "details": [
        "最高支持 4K 输出，开放 Generate 和 Precise Edit API。生成接口最多支持五张参考图，局部编辑可选用蒙版。"
      ],
      "type": "模型更新",
      "source": "https://ideogram.ai/models/4.6/",
      "sourceName": "Ideogram 官方模型页"
    },
    {
      "competitor": "runway",
      "date": "2026-11-19",
      "title": "Runway 上架 Ideogram 4.6",
      "details": [
        "付费方案可使用文生图、图生图和蒙版编辑，提供 2K 与 4K 输出。"
      ],
      "type": "模型更新",
      "source": "https://runway.com/changelog",
      "sourceName": "Runway 官方更新日志"
    },
    {
      "competitor": "runway",
      "date": "2026-11-18",
      "title": "Runway Ads 可直发 Google Display 和 Performance Max",
      "details": [
        "可把 Runway 制作的广告素材直接发到 Google Display 和 Performance Max。",
        "支持轮播、图像和视频组合素材，以及同步查看和暂停 Performance Max 广告活动。"
      ],
      "type": "产品升级",
      "source": "https://runway.com/changelog",
      "sourceName": "Runway 官网"
    },
    {
      "competitor": "hiapi",
      "date": "2026-11-18",
      "title": "HiAPI 的 Seedance 2.5 Flash 增加参考视频输入",
      "details": [
        "参考生视频接口最多支持五段参考视频，可和参考图、参考音频共同使用。"
      ],
      "type": "新功能",
      "source": "https://hiapi.ai/en/changelog?category=model-launch",
      "sourceName": "HiAPI 官方更新日志"
    },
    {
      "competitor": "kling",
      "date": "2026-11-18",
      "title": "可灵 AI App 更新至 v3.10.30：以 Bug 修复与性能优化为主",
      "details": [
        "11 月 18 日 App Store 版本记录（trackId 6738049229）显示 Kling AI 上架 v3.10.30，发布说明为 Bug fixes and performance improvements",
        "本次为客户端维护性版本，官方未披露新增功能；与 11 月 17 日上线的 Kling Image 4.0、11 月 14 日 Kling 4.0 / 4.0 Flash 新增 4:3 与 3:4 画幅构成同一周的连续迭代",
        "网页端当前主推 Kling 4.0 与 Kling Image 4.0：前者主打视听表现、最多 10 张关键帧、3–30 秒时长与 4K/10bit HDR，后者主打文字渲染、组图直出与分层画布",
        "开发者侧 klingai.com/dev/model-release 为 JS 渲染页面，未提供带日期的更新清单；11 月 19 日快手财报电话会提及 Kling 4.0 已进入影视、短剧、广告、游戏等场景，10 月 28 日 API 已面向全球企业客户开放"
      ],
      "type": "修复",
      "source": "https://apps.apple.com/app/id6738049229",
      "sourceName": "App Store 版本记录（Kling AI v3.10.30，2026-11-18）"
    },
    {
      "competitor": "pika",
      "date": "2026-11-18",
      "title": "Pika 发布 Pika Enact 研究预览：实时舞台调度 + 演员指导 + 机位控制",
      "details": [
        "11 月 18 日 Pika 官方站 Latest News 挂出「Research Preview: Pika Enact」，定位为基于 Pika H3 Flex 的实时导戏式创作环境",
        "三大交互模式：Live Staging（鼠标拖动画面中的演员/物体即时改位，场景持续播放）、Live Actor Direction（直接对话给台词/情绪/动作指令，喊 Action 转为新一条连续镜头）、Live Camera Control（鼠标实时控制机位运动）",
        "流式生成：以亚秒级分块持续输出画面与声音，并携带场景上下文，使创作者可在生成过程中实时改戏",
        "性能口径：单服务器生成速度约为播放速度的 1.8 倍；低延迟配置下 H100 画面响应 <0.4 秒（含解码）；鼠标采样 24 次/秒",
        "训练侧采用物理驱动的合成数据引擎，生成带帧级光标轨迹的前后一致视频对，覆盖搬抬、多步搬运、照片人物插入实拍场景等场景",
        "官方将其描述为从「提示词生成」向「片场导戏」的形态演进，属研究预览阶段能力"
      ],
      "type": "新功能",
      "source": "https://pika.art/",
      "sourceName": "Pika 官方站 Latest News（Research Preview: Pika Enact，2026-11-18）"
    },
    {
      "competitor": "runway",
      "date": "2026-11-17",
      "title": "Runway 接入 Kling Image 4.0",
      "details": [
        "付费方案可使用文生图和图生图，一次最多可用 10 张参考图。",
        "支持 2K、4K、8K 分辨率和 8 种宽高比。"
      ],
      "type": "模型更新",
      "source": "https://runway.com/changelog",
      "sourceName": "Runway 官网"
    },
    {
      "competitor": "higgsfield",
      "date": "2026-11-17",
      "title": "Higgsfield 接入 Kling Image 4.0",
      "details": [
        "支持文字与参考图生成，默认 2K，可选 4K 或 8K。",
        "单条提示词最多生成 10 张同风格系列图。"
      ],
      "type": "模型更新",
      "source": "https://higgsfield.ai/creator-hub/changelog",
      "sourceName": "Higgsfield 官网"
    },
    {
      "competitor": "openart",
      "date": "2026-11-17",
      "title": "OpenArt 支持与 Claude 平台关联计费（Linked Billing），订阅与调用额度打通",
      "details": [
        "11 月 17 日 OpenArt 官方更新列表发布「OpenArt Now Supports Linked Billing with Claude Platform」，支持在 Claude 平台侧关联 OpenArt 计费",
        "关联后创作调用与订阅额度统一结算，减少跨平台重复付费与额度割裂，便于团队把 OpenArt 生成能力挂到 Claude 侧工作流中",
        "与 11 月 12 日上线的 MCP / CLI 接入指引配合，外部 Agent 调用链路进一步闭环",
        "同期站内仍在推 Seedance 2.5（30 秒视频、帧级编辑）、Extract Layers、IP Safety Check 等新工具，Kling 4 五折活动持续至 11 月 30 日"
      ],
      "type": "产品升级",
      "source": "https://openart.ai/blog",
      "sourceName": "OpenArt 官方 Blog 更新列表（2026-11-17）"
    },
    {
      "competitor": "runninghub",
      "date": "2026-11-17",
      "title": "RunningHub 全新 Runow 正式上线：新增 Agent 与 Skill，从快捷生成转向智能协作",
      "details": [
        "官方站首页挂出公告「快捷创作全面升级，全新 Runow 正式上线！全新支持 Agent、Skill」，入口切换为 runow/agent",
        "Agent 模式由智能体统筹模型选择、参数配置与多步生成；Skill 支持把调试好的创作流程沉淀为可复用能力",
        "11 月 17 日媒体报道指出新版 Runow 可自动选择 Skill 与模型，用户无需手动连线节点即可跑完从拆解爆款到成片的链路",
        "同期首页在推 Seedream 5.5（支持图层拆分、透明背景）、GPT Image 2.6（生成 GIF 动图、导出可编辑矢量图、生图提速 50%）与自研 RH Upscale 视频超分模型",
        "配合黑五创作狂欢季（11 月 10 日–20 日），Seedance 2.5 Flash 低至 0.016 美元/秒"
      ],
      "type": "产品升级",
      "source": "https://www.runninghub.ai/",
      "sourceName": "RunningHub 官方站公告 + 11-17 媒体报道"
    },
    {
      "competitor": "vidu",
      "date": "2026-11-17",
      "title": "Vidu 开放 MCP 与 CLI 接入：官方 MCP 服务 + 命令行双通道调用视频生成能力",
      "details": [
        "11 月 17 日 Vidu 开放 MCP 与 CLI 访问，官方 MCP 服务地址为 service.vidu.cn/vidu/mcp，连接类型 streamableHttp，Token 鉴权",
        "MCP 支持在 WorkBuddy 等 Agent 客户端接入：可由 AI Agent 按提示词自动配置，也可手动填写 connector 配置，重启后工具自动注入，首次可用 get_server_info 自检",
        "CLI 面向批量与自动化场景，配合 Vidu MCP Skill 可串起完整创作与素材工作流，无需额外安装即可用 MCP 通道",
        "与 11 月 16 日 S2 Editing、11 月 15 日 S2 Avatar 构成同一周内的连续迭代（发布日经多家第三方更新聚合站 11-17 条目交叉核验）",
        "官网首页当前主推 Vidu Q4 与 S11 系列模型"
      ],
      "type": "新功能",
      "source": "https://www.vidu.cn/mcp",
      "sourceName": "Vidu 官方 MCP 文档页"
    },
    {
      "competitor": "kling",
      "date": "2026-11-17",
      "title": "可灵上线 Kling Image 4.0：首个底层自研图像模型，主打文字渲染与主体一致性",
      "details": [
        "11 月 17 日可灵 AI 上线 Kling Image 4.0，官方将其定位为可灵首个底层自研图像模型，网页端与移动端同步开放（经 IT之家、腾讯新闻、新浪等 11 月 17 日报道交叉核验）",
        "强化文字渲染与版式排版能力，海报、封面、电商主图等含中英文字样的成品可直接出图，减少后期补字工序",
        "支持基于参考图的主体与风格一致性控制，同一角色在多张素材间保持外貌与画风稳定，便于短剧、漫剧的连续出图",
        "提供局部重绘与区域编辑能力，可指定画面局部替换元素而不改动其余内容，降低整图重抽成本",
        "与可灵 4.0 系列视频链路衔接：图像侧先定稿，再顺势转视频，缩短从静帧到成片的路径",
        "补齐可灵此前「视频强、图像依靠第三方」的短板，与 11 月 14 日 Kling 4.0 / 4.0 Flash 新增 4:3、3:4 画幅形成同一周内的能力组合"
      ],
      "type": "模型更新",
      "source": "https://klingai.com/cn/",
      "sourceName": "可灵 AI 官方（2026-11-17 上线，经 IT之家 / 腾讯新闻 / 新浪 11-17 报道核验）"
    },
    {
      "competitor": "runway",
      "date": "2026-11-16",
      "title": "Runway App 更新至 v105.0.0：维护性版本，侧重稳定性与性能",
      "details": [
        "11 月 16 日 App Store 版本记录（trackId 1665024375）显示 Runway 上架 v105.0.0，发布说明为 Bug fixes and performance improvements",
        "官方 changelog（runway.com/changelog）最新条目仍为 10 月 27 日的 Runway Ads，11 月中旬未见新功能公告；dev.runway.com/changelog 已下线（返回页面不存在）",
        "runwayml.com/changelog 现 304 跳转至 runway.com/changelog，旧域名抓取容易拿到过期内容，核验时需注意",
        "移动端本次无功能披露，产品迭代仍集中在 Gen-4.5 视频生成与 Aleph 视频编辑链路"
      ],
      "type": "修复",
      "source": "https://apps.apple.com/app/id1665024375",
      "sourceName": "App Store 版本记录（Runway v105.0.0，2026-11-16）"
    },
    {
      "competitor": "higgsfield",
      "date": "2026-11-16",
      "title": "Higgsfield 发布 Short Drama Studio：剧本直出短剧剧集，三阶段流水线可全自动跑完",
      "details": [
        "官方 changelog 于 11 月 16 日收录 Short Drama Studio（higgsfield.ai/short-drama），面向微短剧/系列短片的独立工作台（官方博客 11 月 15 日发布）",
        "三阶段流水线：剧本 Script → 选角与世界观 Cast & World → 剧集 Episodes，可逐阶段人工审核，也可 Auto-generate all 一键全自动（更快但更耗积分）",
        "剧本文档支持 PDF / DOCX / Final Draft FDX / TXT / Markdown 上传，单文件上限 10MB；画幅覆盖 9:16（默认）与 21:9、16:9、4:3、3:4、1:1",
        "内置 15 种风格预设，含 Higgsfield Cinematic、K-Drama、90s、Dark Academia、Anime、Classic 3D、Noir 3D、Classic 2D 等",
        "剧集草稿 480p 生成、成片 720p / 1080p；Attraction 参数控制角色表情表现力，配 Agent 面板接受对话式改稿",
        "全部消耗 Higgsfield credits：人脸方案免费生成，其余动作在按钮上显示预估积分，官方称积分主要花在剧集生成上"
      ],
      "type": "新功能",
      "source": "https://higgsfield.ai/blog/higgsfield-short-drama-studio",
      "sourceName": "Higgsfield 官方 Changelog（2026-11-16）"
    },
    {
      "competitor": "kling",
      "date": "2026-11-14",
      "title": "可灵 API 更新：Kling 4.0 / 4.0 Flash 画面比例新增 4:3、3:4，补齐横竖屏中间档",
      "details": [
        "11 月 14 日可灵官网 API 更新公告：Kling 4.0 与 Kling 4.0 Flash 的「文生视频」和「全能参考生视频」接口，settings.aspect_ratio 现支持设为 4:3 或 3:4",
        "此前可灵 API 侧支持的画面比例含 16:9、9:16、1:1、21:9 及自适应比例，本次新增的两档补上了横屏与竖屏之间的经典画幅位",
        "4:3 / 3:4 直接对应复古胶片、老电视素材与部分社交平台图文转视频场景，创作者不必再靠裁切或加边框迁就已固定画幅",
        "属参数层扩展，请求结构与计费方式不变，已接入 4.0 / 4.0 Flash 的开发者无需改造代码即可传入新比例",
        "距 11 月 4 日 Kling 4.0 Flash API 上线仅 10 天，可灵正以高频小步迭代补齐 4.0 系列的工程化细节，而非等待下一个大版本"
      ],
      "type": "产品升级",
      "source": "https://klingai.com/document-api/updates/api",
      "sourceName": "可灵 AI 官方 API 更新公告（2026-11-14）"
    },
    {
      "competitor": "luma",
      "date": "2026-11-14",
      "title": "Luma 上线画布智能整理器：Agent 读懂素材关系，可为上万素材的画板自动分组打标",
      "details": [
        "11 月 14 日 Luma 官方发布 Product 更新：Luma agent 新增「智能整理」能力，可理解画布上有什么，并按团队的工作方式自动组织",
        "可对整张画板、单个 frame 或某个选区发起整理请求，Agent 按素材归属关系自动分组并打标签，支持按产品、概念、活动、生产阶段、渠道等维度成组",
        "Agent 不只数素材数量，而是读每个素材的内容、由什么生成而来、周围有什么：能区分参考图与生成变体、追踪版本与源图的衍化链路、把素材关联回 brief",
        "大项目按区块推进，单板最多支持 10,000 个素材；日常清理可只整理选区或单个 frame，画板其余部分保持不动",
        "支持自定义规则，例如「按背景色调排序并匹配标签」「按产品与活动概念分组」；新素材进入时可主动建议分组，用户确认前不会移动任何内容",
        "整理动作全程可逆，撤销某次整理不会丢失其后做的编辑；Agent 不会自行重排画布，结束后会告知具体改动了什么"
      ],
      "type": "新功能",
      "source": "https://lumalabs.ai/news/ai-board-manager",
      "sourceName": "Luma AI 官方 News（2026-11-14）"
    },
    {
      "competitor": "pixverse",
      "date": "2026-11-14",
      "title": "PixVerse App 更新至 3.22.30：上线 Beat Sync 节奏卡点短视频生成，含 Bug 修复与体验优化",
      "details": [
        "11 月 14 日 PixVerse App 发布 3.22.30 版本（Android 包名 com.pixverseai.pixverse，版本号 426），Google Play 商店更新日期标注为 2026-11-14",
        "新增 Beat Sync 短视频生成器（What's New 首项）：可让画面节奏自动对齐音乐节拍，一键产出卡点短视频，无需再导出到剪辑软件手动对轨",
        "同版本包含 Bug 修复与体验优化，定位为使用流畅度提升，未涉及新的视频基础模型或分辨率档位变化",
        "与 11 月 8 日上线的 Draw to Fly 站内迷你应用同属移动端轻量化创作补强：前者解决「怎么拍」，Beat Sync 解决「怎么卡点成片」",
        "官方渠道（pixverse.ai/en/changelog）当前不可直读，本条以应用商店版本记录与带日期的新版本说明交叉核验后入库"
      ],
      "type": "新功能",
      "source": "https://play.google.com/store/apps/details?id=com.pixverseai.pixverse",
      "sourceName": "Google Play 版本记录 / Appteka（2026-11-14）"
    },
    {
      "competitor": "runway",
      "date": "2026-11-13",
      "title": "Runway 接入 LTX Alphagen 视频抠像模型",
      "details": [
        "可从视频生成独立 Alpha 通道的抠像结果。",
        "支持两路输出和 ProRes 格式。"
      ],
      "type": "模型更新",
      "source": "https://runway.com/changelog",
      "sourceName": "Runway 官网"
    },
    {
      "competitor": "runway",
      "date": "2026-11-13",
      "title": "Runway MCP 在 ChatGPT 上线 Ad Director",
      "details": [
        "输入广告需求和商品参考后，Ad Director 可生成制作方案。",
        "审阅方案后，可在 ChatGPT 的 Runway MCP 内生成商品广告。"
      ],
      "type": "新功能",
      "source": "https://runway.com/changelog",
      "sourceName": "Runway 官网"
    },
    {
      "competitor": "higgsfield",
      "date": "2026-11-13",
      "title": "Higgsfield 上线 GPU Harness 云端工作环境",
      "details": [
        "可按需选择 GPU、CPU、内存和存储，用预装环境处理 3D 渲染和自定义模型等工作。",
        "可通过创作助手或云桌面操作，停止运行后可从保存的工作区继续。"
      ],
      "type": "新功能",
      "source": "https://higgsfield.ai/creator-hub/changelog",
      "sourceName": "Higgsfield 官网"
    },
    {
      "competitor": "jimeng",
      "date": "2026-11-13",
      "title": "即梦 AI 上线 Seedance 2.5 4K：样片模式打通 480P 试创意到 4K 出成片，Flash 限时 0.08 元/秒",
      "details": [
        "11 月 13 日即梦 AI 宣布 Seedance 2.5 4K 正式上线，创作者可在即梦内直接以 4K 分辨率生成视频",
        "同步开放「样片模式」：先用 480P 低成本批量验证画面内容、镜头调度与节奏，方向确定后再以 4K 输出最终成片",
        "此前的样片模式对应的是 480P 样片到 1080P 成片的流程，本次把低成本试错与高规格输出的衔接延伸到 4K 档",
        "限时福利：Seedance 2.5 flash 低至 0.08 元/秒，Seedance 2.5 低至 0.15 元/秒；官方未说明活动截止时间与对应分辨率档位，实际消耗以平台内展示为准",
        "Seedance 2.5 为字节 2026 年 7 月 31 日发布的新一代视频模型，主打长叙事、多模态参考与视频编辑；本次更新重在把输出规格抬到 4K，而非更换底座模型",
        "目标场景覆盖短剧与剧情短片的分镜试错、广告电商的低成本创意确认，以及个人创作者把预算集中到最终成片"
      ],
      "type": "模型更新",
      "source": "https://www.aihub.cn/news/seedance-2-5-4k-release",
      "sourceName": "AIHub（2026-11-14 报道，事件日 2026-11-13）"
    },
    {
      "competitor": "libtv",
      "date": "2026-11-13",
      "title": "LibTV 全球首发上线 Seedance 2.5 Flash：面向全部用户开放，双 11 期 720P 有参视频低至 0.10 元/秒",
      "details": [
        "11 月 13 日 LibTV 全球首发上线 Seedance 2.5 Flash，面向所有用户开放，主打更低成本、更高效率完成高质量视频创作",
        "双十一限时价格加码：720P 有参视频低至 0.10 元/秒（Seedance 2.5 Flash 常规定价约 0.99 元/秒），为目前公开渠道最低档",
        "智东西 11 月 13 日实测：在 LibTV 以 480P / 15 秒 / 16:9 / 开启声音出片，快速动作准确、人物与场景一致性较好，画面文字偶有乱码",
        "官方口径仍将 flash 定位为速度与成本优先档，与 Seedance 2.5 形成「高清正片 + 高频试片」的双线组合",
        "距 11 月 12 日首批接入仅隔一天，LibTV 从「陆续开放」升级为「全球首发 + 专属价格」，在国内聚合型视频平台中抢到首发身位"
      ],
      "type": "模型更新",
      "source": "https://www.163.com/dy/article/KE53UO1I0511D3QS.html",
      "sourceName": "网易号·AI异类 / 智东西实测（2026-11-13）"
    },
    {
      "competitor": "runway",
      "date": "2026-11-13",
      "title": "Runway 上线 Seedance 2.5 Flash：平台再引入第三方视频模型，480P 0.07 美元/秒、无 1080P 档",
      "details": [
        "Runway 于 11 月 13 日 01:23 UTC 发布上线通告，Seedance 2.5 Flash 已可在 Runway 平台调用，比字节自家 BytePlus ModelArk 早两天",
        "定价：480P 0.07 美元/秒、720P 0.15 美元/秒，约为 Seedance 2.5 的 0.103 / 0.231 美元的三分之二；Flash 不提供 1080P 档",
        "字节侧文档口径：BytePlus ModelArk 自 11 月 15 日 14:00（UTC+8）起开放在线体验与 API 调用，模型 id 为 dreamina-seedance-2-5-flash-261115",
        "对 Runway 的意义：在自研 Gen-4.5 / Aleph 2.0 之外继续扩充第三方模型目录，以「聚合 + 快速上新」承接价格敏感与高频试片需求",
        "该模型为 Seedance 2.5 的轻量档（非新架构、无技术报告），主打速度与成本；1080P 及以上仍需回退 Seedance 2.5 或 Gen-4.5"
      ],
      "type": "模型更新",
      "source": "https://www.orcarouter.ai/blog/seedance-2-5-flash-runway",
      "sourceName": "OrcaRouter 分析 / Runway 官方发布（2026-11-13）"
    },
    {
      "competitor": "pixeldojo",
      "date": "2026-11-12",
      "title": "PixelDojo 接入 Seedream 5.5 图像模型",
      "details": [
        "可输出透明背景 PNG。",
        "同时接入 Character Studio、Character Sheets、Consistent Characters、Reality Polisher 和 Canvas。"
      ],
      "type": "模型更新",
      "source": "https://pixeldojo.ai/changelog/2026-11",
      "sourceName": "PixelDojo 官网"
    },
    {
      "competitor": "higgsfield",
      "date": "2026-11-12",
      "title": "Higgsfield 接入 Seedance 2.5 Flash 视频模型",
      "details": [
        "可生成 480p 或 720p 的带同步声音的预览，支持 Omni 参考和首尾帧。",
        "同一组提示词和参考素材可复用到 Seedance 2.5 生成成片。"
      ],
      "type": "模型更新",
      "source": "https://higgsfield.ai/creator-hub/changelog",
      "sourceName": "Higgsfield 官网"
    },
    {
      "competitor": "jimeng",
      "date": "2026-11-12",
      "title": "Seedance 2.5 flash 发布并首批登陆即梦：速度翻倍、价格较 Seedance 2.5 低约 34%",
      "details": [
        "火山引擎 11 月 12 日推出视频生成模型 Seedance 2.5 flash，官方称其为当前效果最接近 Seedance 2.5 的版本，生成速度提升一倍",
        "720P 文生/图生视频价格约 0.99 元/秒，较 Seedance 2.5 降低约 34%，与 Seedance 2.0 定价持平",
        "单段最长 30 秒，单次最多输入 10 张图片、5 段视频与 5 段音频，提供 480P / 720P 两档分辨率",
        "即日起陆续在即梦、LibTV、Updream、Creao AI、TapNow 等平台上线，API 计划 11 月 15 日上线火山方舟",
        "Seedance 2.5 系列由此形成旗舰（画质/1080P-4K）与 flash（速度/成本）双线，补齐高频批量生产场景"
      ],
      "type": "模型更新",
      "source": "https://www.cnstock.com/commonDetail/827612",
      "sourceName": "上海证券报·中国证券网 / 网易智能（2026-11-12）"
    },
    {
      "competitor": "libtv",
      "date": "2026-11-12",
      "title": "LibTV 接入 Seedance 2.5 flash：30 秒内批量出片，成本下探约三成",
      "details": [
        "作为火山引擎首批合作平台之一，LibTV 于 11 月 12 日起陆续开放 Seedance 2.5 flash 模型调用",
        "flash 版本在效果接近 Seedance 2.5 的前提下生成速度提升一倍，720P 约 0.99 元/秒，较 2.5 降低约 34%",
        "支持单段最长 30 秒，最多 10 图 + 5 视频 + 5 音频混合输入，覆盖 480P / 720P",
        "对以剧本 + 分镜 + 成片为主链路的 LibTV 而言，flash 更适合批量素材与初版镜头生成，高清镜头仍走 Seedance 2.5"
      ],
      "type": "模型更新",
      "source": "https://www.cnstock.com/commonDetail/827612",
      "sourceName": "上海证券报·中国证券网（2026-11-12）"
    },
    {
      "competitor": "updream",
      "date": "2026-11-12",
      "title": "updream 同步上线 Seedance 2.5 flash：预览渲染提速，单秒成本约 0.99 元",
      "details": [
        "updream 于 11 月 12 日起陆续上线 Seedance 2.5 flash，成为火山引擎首批接入平台之一",
        "模型生成速度提升一倍、价格较 Seedance 2.5 降低约 34%，720P 文生/图生视频约 0.99 元/秒",
        "支持 30 秒单段直出与 10 图 / 5 视频 / 5 音频多模态混合输入，输出 480P / 720P",
        "与 updream 的 3D 预演、分镜预演流程结合后，可先用 flash 低成本试片、再切高保真模型出正片"
      ],
      "type": "模型更新",
      "source": "https://www.cnstock.com/commonDetail/827612",
      "sourceName": "上海证券报·中国证券网（2026-11-12）"
    },
    {
      "competitor": "tapnow",
      "date": "2026-11-12",
      "title": "TapNow 接入 Seedance 2.5 flash：节点画布新增高性价比视频模型，速度翻倍",
      "details": [
        "TapNow 于 11 月 12 日起陆续提供 Seedance 2.5 flash，为火山引擎首批上线平台之一",
        "flash 版本生成速度提升一倍，720P 约 0.99 元/秒，较 Seedance 2.5 便宜约 34%，与 Seedance 2.0 同价",
        "支持 30 秒单段生成、最多 10 张图片 + 5 段视频 + 5 段音频输入，分辨率 480P / 720P",
        "在 TapNow 的节点式画布中可用于批量试镜头与并行分支生成，降低多版本对比的算力成本"
      ],
      "type": "模型更新",
      "source": "https://www.cnstock.com/commonDetail/827612",
      "sourceName": "上海证券报·中国证券网（2026-11-12）"
    },
    {
      "competitor": "hailuo",
      "date": "2026-11-12",
      "title": "海螺 AI App 更新至 v4.24.0：品牌视觉焕新，同步推出全新订阅 M Plan",
      "details": [
        "11 月 12 日海螺 AI（MiniMax）Android 端发布 v4.24.0（包名 com.xproducer.yingshiai），多个应用站版本记录标注更新日期为 2026-11-12",
        "官方更新说明首项为品牌视觉整体焕新，App 图标、界面配色与品牌标识同步调整",
        "同版本推出全新订阅方案 M Plan，与原有订阅档位并行，用于承载更高额度的多模态调用",
        "端内已整合视频、音频、图片多模态生成，以及深度研究、演示文稿、全栈应用构建与远程控制长程任务等 Agent 能力，本条更新集中在端侧体验与商业化层",
        "未涉及底层视频模型版本变化；11 月 11 日海螺侧接入 MiniMax H3 Max 的 API 更新仍在生效"
      ],
      "type": "产品升级",
      "source": "https://m.87g.com/az/203271.html",
      "sourceName": "应用商店版本记录（海螺 AI v4.24.0，2026-11-12）"
    },
    {
      "competitor": "ltxstudio",
      "date": "2026-11-12",
      "title": "LTX Studio 更新至 1.6.2：以修复与稳定性优化为主，配套 LTX-2 API 四项 VFX 能力落地",
      "details": [
        "11 月 12 日 LTX Studio 发布 1.6.2 版本，更新说明以问题修复、导出与交互稳定性优化为主，未引入新的生成模型档位",
        "与 11 月 10 日 LTX API 上线的 Alpha Generation、Video Upscale、SDR-to-HDR、Reframe 四项能力形成配套，站内工作流可直接调用升级后的画质与重构链路",
        "LTX-2 系列仍是平台主力视频模型，1.6.x 版本线集中处理工程细节而非能力扩张",
        "第三方工具目录（TAAFT）与版本留档站均记录该版本发布于 2026-11-12，可与官方 release notes 交叉对应"
      ],
      "type": "修复",
      "source": "https://ltx.io/release-notes",
      "sourceName": "LTX Studio 官方 Release Notes（1.6.2，2026-11-12）"
    },
    {
      "competitor": "higgsfield",
      "date": "2026-11-11",
      "title": "Higgsfield 支持 Seedance 2.5 输出 4K，站内多模型档位再往上探一档",
      "details": [
        "11 月 11 日 Higgsfield 官方 changelog 记录 Seedance 2.5 已支持 4K 输出，站内可直接选择 4K 档位生成",
        "4K 档位沿用 Seedance 2.5 的参考图 / 参考视频一致性能力，适配广告片、电商主图转视频等对分辨率要求高的交付场景",
        "与 11 月 10 日上线的前一档模型更新形成同一周内连续补强，Creator Hub 侧同步更新说明",
        "Higgsfield 仍以多模型聚合为核心，Seedance 2.5 与自家 Cinema Studio、Shorts 等链路并存",
        "同期官方推出限时折扣活动，本条只登记模型能力变化，营销活动不计入功能更新"
      ],
      "type": "模型更新",
      "source": "https://higgsfield.ai/creator-hub/changelog",
      "sourceName": "Higgsfield 官方 Changelog（2026-11-11）"
    },
    {
      "competitor": "runway",
      "date": "2026-11-11",
      "title": "Runway 调整 Seedream 5 Pro Layers 计费：由每次 18 credits 改为按返回图像张数计费",
      "details": [
        "官方 API Changelog 11 月 11 日记录：seedream5_pro_layers 不再按 18 credits / 次分解计费，改为按返回图像计费",
        "1K 与 1.5K 为 3 credits / 张，2K 与 auto 为 5 credits / 张，基础图与每一层分别计数",
        "分解任务会按最坏情况预留 credits，实际用量以返回图像数量结算",
        "计费颗粒度细化到图层，鼓励开发者在图像编辑工作流中按需控制拆分深度"
      ],
      "type": "产品升级",
      "source": "https://thismonthinai.com/updates/runway/2026-11",
      "sourceName": "Runway API Changelog（Nov 11, 2026，经 This Month in AI 索引）"
    },
    {
      "competitor": "hailuo",
      "date": "2026-11-11",
      "title": "MiniMax 开源 H3-Image 模型权重：10 秒内生成 4K 图像，支持文生图、参考生成与图像编辑",
      "details": [
        "MiniMax 于 11 月 11 日发布并开源 MiniMax H3-Image，基于 H3 底座构建，官方称可在 10 秒内生成 4096×4096 的 4K 图像",
        "同一模型覆盖文本生成图像、参考图生成与图像编辑三类任务，此前海螺已于 11 月 9 日提供该模型预览",
        "开源权重延续 MiniMax 消费级硬件本地部署路线，与此前 FastH3 Omni 开源口径一致",
        "图像模型的持续迭代为海螺 H3 视频管线提供更强的参考图与素材生产能力"
      ],
      "type": "模型更新",
      "source": "https://poyo.ai/hub/2026-11-11-ai-news",
      "sourceName": "PoYo 2026-11-11 AI Daily（引 MiniMax 官方发布）"
    },
    {
      "competitor": "runway",
      "date": "2026-11-10",
      "title": "Runway 接入 Seedream 5.5 和 Seedream 5.5 Layers",
      "details": [
        "可在工具模式、Workflows 和 Agent 中使用。",
        "支持原生透明 PNG 和图层操作，可连续进行多轮编辑。"
      ],
      "type": "模型更新",
      "source": "https://runway.com/changelog",
      "sourceName": "Runway 官网"
    },
    {
      "competitor": "runway",
      "date": "2026-11-10",
      "title": "Runway MCP 接入 Gemini Omni 1.2 Flash",
      "details": [
        "可在 Runway MCP 中用文字提示生成带同步音频的视频。"
      ],
      "type": "模型更新",
      "source": "https://runway.com/changelog",
      "sourceName": "Runway 官网"
    },
    {
      "competitor": "runway",
      "date": "2026-11-10",
      "title": "Seedream 5 Pro Layers 上线 Runway Dev：一张图拆成可编辑图层",
      "details": [
        "Runway Dev 新增 seedream5_pro_layers 模型，把单张 PNG / JPEG 源图拆分为可独立编辑的图层，服务图像编辑工作流",
        "调用走 text to image 端点，可附提示词，分辨率支持 auto / 1K / 1.5K / 2K",
        "面向海报、电商素材、版式重组等需要分层二次编辑的场景，输出可直接进入图层化后期",
        "与 Runway 近期密集接入第三方模型的策略一致（此前已上线 Kling 4.0 Flash、GPT Image 2.6 Flare、Gemini Omni 1.2 Flash）"
      ],
      "type": "新功能",
      "source": "https://thismonthinai.com/updates/runway/2026-11",
      "sourceName": "Runway API Changelog（Nov 10, 2026，经 This Month in AI 索引）"
    },
    {
      "competitor": "pollo",
      "date": "2026-11-10",
      "title": "Pollo 上线 Seedream 5.5：多轮精修 + 多语言排版，限时 8 折",
      "details": [
        "Pollo 更新日志 11 月 10 日记录 Seedream 5.5 上线，支持多轮编辑与细节保留式改图",
        "精准编辑：替换服装、颜色、配饰或表情时保留周围细节；「继续编辑」可连续多轮精修",
        "强化人像与产品图的自然光线与纹理表现，并支持海报、标签等设计的易读文字排版",
        "11 月 10 日至 16 日限时 8 折，配合图片赛道补齐 Seedream 系列最新版本"
      ],
      "type": "模型更新",
      "source": "https://pollo.ai/zh/whats-new",
      "sourceName": "Pollo AI 更新日志（2026-11-10）"
    },
    {
      "competitor": "pollo",
      "date": "2026-11-10",
      "title": "Pollo 推出故事视频（Story Video）：脚本转分镜场景 + 角色一致性 + 有声旁白",
      "details": [
        "11 月 10 日上线 AI Story Video 生成器，面向 YouTube、TikTok 等平台的叙事类内容",
        "脚本变故事：把剧本改写成节奏连贯、符合所选视觉风格的分镜场景",
        "角色一致性：同一人物在不同场景中保持可辨识的形象特征",
        "有声故事：为每个场景配旁白、音乐与音效，输出可直接发布的成片",
        "同步开启 Pollo Storyland 挑战赛（11 月 10 日至 23 日），要求 720p 以上、时长不少于 30 秒"
      ],
      "type": "新功能",
      "source": "https://pollo.ai/zh/whats-new",
      "sourceName": "Pollo AI 更新日志（2026-11-10）"
    },
    {
      "competitor": "jimeng",
      "date": "2026-11-10",
      "title": "即梦调整会员订阅价格：连续包月首月折扣由约 5.2 折降至 4 折",
      "details": [
        "11 月 10 日即梦网页版会员页改版，连续包月首月折扣在多数档位由约 5.2 折下调至 4 折",
        "超级会员首月价格由 ¥2235 降至 ¥1706，高级会员档位由 ¥1168 降至 ¥896",
        "会员权益列表统一加上勾选标记，功能项更直观；页面底部「短剧工作室」推广区块被移除",
        "与 10 月底短剧工作室上线、Seedance 2.5 双 11 折扣形成组合，进一步压低专业创作者首月入局成本"
      ],
      "type": "产品升级",
      "source": "https://headsup.bot/changes/jimeng-jianying-com",
      "sourceName": "HeadsUp.bot 变更记录（Nov 10, 2026）"
    },
    {
      "competitor": "ltxstudio",
      "date": "2026-11-10",
      "title": "LTX API 新增 Mask Extraction 与 Video Upscale 两个异步端点：前景/背景分离遮罩 + 视频超分",
      "details": [
        "官方 API Changelog 11 月 10 日记录新增 Mask Extraction 端点 /v2/video-alpha-gen，可从视频画面提取前景与背景分离的遮罩输出",
        "同日新增 Video Upscale 端点 /v2/video-upscale，对已有视频做 1080p/4K 分辨率放大",
        "两个端点均为异步任务模式：先创建任务，再轮询状态与结果，与既有视频生成端点保持一致",
        "同一 Changelog 此前记录 11 月 5 日已支持 HDR output_colorspace 输出参数"
      ],
      "type": "新功能",
      "source": "https://docs.ltx.video/api-changelog",
      "sourceName": "LTX API Changelog（Nov 10, 2026）"
    },
    {
      "competitor": "higgsfield",
      "date": "2026-11-10",
      "title": "Higgsfield 接入字节 Seedream 5.5 图像模型：原生 RGBA 透明输出 + 最多百轮连续编辑",
      "details": [
        "字节跳动 11 月 9 日正式发布 Seedream 5.5 后，Higgsfield 模型列表同步上架该模型，官网首页可见 Seedream 5.5 入口",
        "能力与官方口径一致：原生 Alpha 透明素材直出、非编辑区域像素级保持、围绕同一作品最多 100 轮连续编辑",
        "光照材质与皮肤纹理增强，减少过度油亮与过曝；复杂字形与密集小字渲染改善",
        "此前平台已接入 Seedream 5.0 Flash，本次为同一条模型线的版本升级"
      ],
      "type": "模型更新",
      "source": "https://higgsfield.ai/",
      "sourceName": "Higgsfield 官网模型列表（Seedream 5.5）"
    },
    {
      "competitor": "runway",
      "date": "2026-11-09",
      "title": "Runway MCP 接入 GPT Image 2.6",
      "details": [
        "可生成和编辑透明背景 PNG。",
        "也可生成 GIF 动图和 SVG 矢量图。"
      ],
      "type": "模型更新",
      "source": "https://runway.com/changelog",
      "sourceName": "Runway 官网"
    },
    {
      "competitor": "pollo",
      "date": "2026-11-09",
      "title": "Pollo 智能体接入 Claude Fable 5.2：新增 3D 建模与视觉推理能力",
      "details": [
        "11 月 9 日 Pollo 智能体新增 Claude Fable 5.2 模型选项，可在现有工作区直接切换使用",
        "3D 建模：把想法直接转成较精细的 3D 资产，补齐此前以 2D 为主的产出形态",
        "视觉推理：通过专用推理模型理解复杂视觉任务，提升多步编辑与素材判断的准确度",
        "延续 Pollo 智能体多模型并挂的路线（此前已并入 DeepSeek V4.1 FLASH、Gemini 4 Argon）"
      ],
      "type": "产品升级",
      "source": "https://pollo.ai/zh/whats-new",
      "sourceName": "Pollo AI 更新日志（2026-11-09）"
    },
    {
      "competitor": "hailuo",
      "date": "2026-11-09",
      "title": "海螺上线 MiniMax H3-Image 图像模型预览：最多 16 张参考图、最高 4K 输出",
      "details": [
        "11 月 9 日海螺（Hailuo）图像模型列表首位出现 MiniMax-H3-Image，模型 id 为 MiniMax-H3-Image，处于预览形态",
        "支持最多 16 张参考图作为输入，单次提示词长度上限提升至 32000 字符，最高可输出 4K 图像",
        "官方暂未开放 H3-Image 的模型权重与对外 API，仅站内可用",
        "海螺视频侧仍以 Hailuo 3.0 为主力模型，本次新增为图像模型线"
      ],
      "type": "模型更新",
      "source": "https://hailuoai.video/",
      "sourceName": "海螺 AI 官方（图像模型列表）"
    },
    {
      "competitor": "jimeng",
      "date": "2026-11-09",
      "title": "字节 Seed 发布图像模型 Seedream 5.5，同步在即梦网页版上线：支持百轮多轮编辑与原生 RGBA 透明素材",
      "details": [
        "字节跳动 Seed 官方博客 11 月 9 日宣布正式发布 Seedream 5.5，明确「今天正式发布」，并公布多轮编辑、透明素材、质感与文字渲染三项核心升级",
        "多轮编辑实现非编辑区域像素级保持、消除色彩偏移，可围绕同一作品连续修改最多 100 轮，降低长期编辑中的细节丢失与画质衰减",
        "原生 RGBA 透明素材生成：直接输出带 Alpha 通道的透明/半透明图像并精细处理轮廓边缘，省去后期抠图修边",
        "改善光照、材质与皮肤纹理，减少过度油亮与过曝；同时显著提升文字渲染，对复杂字形与密集小字还原更准",
        "即梦网页版入口为「创作-生成/画布-选择 Seedream 5.5」，豆包 App/网页版、豆包工作技能、火山方舟体验中心同步陆续上线"
      ],
      "type": "模型更新",
      "source": "https://seed.bytedance.com/zh/blog/more-realistic-images-more-stable-editing-across-100-rounds-introducing-seedream-5-5",
      "sourceName": "字节跳动 Seed 官方博客"
    },
    {
      "competitor": "pixverse",
      "date": "2026-11-08",
      "title": "PixVerse 上线 Draw to Fly 站内迷你应用：先画路径，再让画中场景沿路径飞出电影感 FPV 镜头",
      "details": [
        "官方社交账号 11 月 6 日发布演示视频并于 11 月 8 日正式上线 Draw to Fly 迷你应用，入口位于 app.pixverse.ai 的 mini-apps 目录",
        "玩法只有两步：在画面里画出一条路径，镜头即沿该路径运动完成转向与穿行，产出第一人称视角（FPV）飞行观感，而非常规固定机位或平滑推拉",
        "官方演示场景为微缩玩具房，强调镜头能跟住「每一个转弯和拐角」，定位「画一条线就变成 FPV 大片」的轻量创意玩法",
        "官方本次仅发布演示与试用邀请，未公布开放范围、额度限制与更多可调参数；同月 PixVerse Canvas 已上线 Best Take 候选对比功能"
      ],
      "type": "新功能",
      "source": "https://app.pixverse.ai",
      "sourceName": "PixVerse 官方（含 11-06 官方演示记录）"
    },
    {
      "competitor": "higgsfield",
      "date": "2026-11-06",
      "title": "Higgsfield 发布 Miracle 视频后期技术：把视频矢量化分层，支持单主体像素级实时编辑（私有 Beta）",
      "details": [
        "官方 changelog 与 X 公告同步上线 Miracle，定位为 Higgsfield 最新的专有后期制作技术",
        "核心是把任意视频「矢量化」拆成多个图层（人物、衣物、天空、招牌等），从而在视频播放过程中只改动其中一个对象，做到局部、像素级实时编辑",
        "官方称每帧都保留影视级后期所需的图像深度信息，并内置 world knowledge 辅助理解画面语义",
        "当前为私有 Beta + 候补名单制，官方尚未公布定价、开放时间与文件限制，外部用户暂无法直接使用"
      ],
      "type": "新功能",
      "source": "https://higgsfield.ai/creator-hub/changelog",
      "sourceName": "Higgsfield Changelog"
    },
    {
      "competitor": "runway",
      "date": "2026-11-05",
      "title": "Runway Workflows 支持 Seedance 2.5 草稿模式",
      "details": [
        "可在 Workflows 先生成 480p 预览，再把选中的版本增强到 1080p 或 4K。",
        "草稿和增强后的视频会归在同一组，方便比较。"
      ],
      "type": "新功能",
      "source": "https://runway.com/changelog",
      "sourceName": "Runway 官网"
    },
    {
      "competitor": "openart",
      "date": "2026-11-05",
      "title": "OpenArt 上线 GPT Image 2.6：覆盖图像生成、编辑与 GIF 输出",
      "details": [
        "OpenArt 官方博客 11 月 5 日发布「GPT Image 2.6 Overview – Tech Specs, Key Features, and How to Use It on OpenArt」，确认该模型已在平台内可直接选用",
        "官方概览将该模型定位为统一支持图像生成、图像编辑与 GIF 动图输出的单一图像模型",
        "同期配套发布 GPT Image 2.6 提示词指南，针对生成、编辑与 GIF 三类任务给出写法建议",
        "平台内容侧同期主推 Director 影视级智能体与 Arena 模型榜单"
      ],
      "type": "模型更新",
      "source": "https://openart.ai/blog/",
      "sourceName": "OpenArt 官方博客（Nov 5, 2026）"
    },
    {
      "competitor": "kling",
      "date": "2026-11-05",
      "title": "Kling 4.0 Flash 面向全部用户开放：官网 / API / MCP / CLI / Adobe 插件全链路接入",
      "details": [
        "可灵 AI 宣布 Kling 4.0 Flash 向全球所有用户全面开放，定位高频创作与高性价比场景，不再限定灰度或会员档位",
        "接入方式除官网与 API 外，新增 MCP、CLI 及 AI 插件，可在 Claude 等 Agent 端直接调度可灵批量出片",
        "Adobe 生态打通：Photoshop、Premiere Pro、After Effects 内可通过可灵插件直接调用该模型，进入专业影视工作流",
        "官方强调 4.0 Flash 主打批量多版本测试与自动化成片的生产效率，与 4.0 的影视级长镜头路线形成高低搭配"
      ],
      "type": "模型更新",
      "source": "https://klingai.com/document-api/updates/api",
      "sourceName": "Kling AI 官方更新公告"
    },
    {
      "competitor": "runway",
      "date": "2026-11-05",
      "title": "Runway 公开 Characters 实时推理系统优化：57B 模型 H100 用量从 8 块降到 4 块，24fps 实时生成",
      "details": [
        "Runway 研究博客发布 Real-Time Video at Batch Size One，介绍 Runway Characters 的推理系统设计（论文 arXiv:2611.05642）",
        "提示词编码、扩散去噪、VAE 解码全链路按「单请求实时」重构，目标不是吞吐而是让单个用户也能拿到 24fps 实时画面",
        "核心手段为模型量化、kernel 融合、编译优化与内存驻留策略组合，使 57B 参数模型在 4 张 H100 上跑通实时推理（此前需 8 张）",
        "文中提到已用于 Runway Characters 线上部署，同等算力可服务的并发实时会话翻倍"
      ],
      "type": "产品升级",
      "source": "https://runway.com/news/research/real-time-video-at-batch-size-one",
      "sourceName": "Runway Research"
    },
    {
      "competitor": "ltxstudio",
      "date": "2026-11-05",
      "title": "LTX-2 v1.6.1 发布：新增 ACES2065-1 / AP0 HDR 色彩流程，兼容 LTX-2.5 前馈层",
      "details": [
        "新增 EXRColorSpace.ACES2065_1 与 Primaries.AP0，--hdr / --exr-colorspace / --input-colorspace 支持 SMPTE ST 2065-1 输入输出",
        "ACES2065-1 EXR 以 ST 2065-4 合规的无压缩 half-float 容器输出（compression=none、acesImageContainerFlag=1、adoptedNeutral）",
        "ltx_kernels_inductor 编译后端新增 LinearGELUNoBiasPass，可融合无 bias 的线性投影 + tanh GELU（对应 LTX-2.5 视频前馈层）",
        "DubItPipeline 与 TI2VidTwoStagesHQPipeline 不再自行进入 inference_mode，便于需要梯度的场景调用"
      ],
      "type": "模型更新",
      "source": "https://github.com/Lightricks/LTX-2/releases/tag/v1.6.1",
      "sourceName": "Lightricks GitHub Releases"
    },
    {
      "competitor": "higgsfield",
      "date": "2026-11-04",
      "title": "Higgsfield 接入 Kling 4.0 Flash",
      "details": [
        "可用参考、首帧或视频编辑模式生成 3–20 秒的 720p 视频。",
        "可提供最多 10 张图片和 5 段视频作参考，帧控制仅限首帧。"
      ],
      "type": "模型更新",
      "source": "https://higgsfield.ai/creator-hub/changelog",
      "sourceName": "Higgsfield 官网"
    },
    {
      "competitor": "kling",
      "date": "2026-11-04",
      "title": "Kling 4.0 与 Kling 4.0 Flash API 全面上线：4.0 支持 30 秒原生直出，Flash 覆盖 3-20 秒轻量场景",
      "details": [
        "可灵 API 更新公告：Kling 4.0 API 全面上线，原生视频生成最长支持 30s，支持 720P/1080P（10-bit 4K 即将上线），新增 21:9 与自适应比例",
        "新增灵活关键帧能力，最多支持 10 张关键帧输入；提示词上限提升至 26000 英文字符，参考图片最多 10 张、参考视频最多 5 段，全能参考单次任务最多 15 个素材",
        "文生视频 / 图生视频 / 全能参考生视频分别开放 /text-to-video/kling-4.0、/image-to-video/kling-4.0、/omni-video/kling-4.0 接口，4.0 全能参考接口支持直接引用音色",
        "Kling 4.0 Flash API 同步上线：轻量版支持 3-20s 视频生成，输出 720P，图生视频支持单张首帧输入",
        "计费改为按总时长计费（输入视频时长 + 输出视频时长共同决定）"
      ],
      "type": "模型更新",
      "source": "https://klingai.com/document-api/updates/api",
      "sourceName": "可灵 AI API 更新公告"
    },
    {
      "competitor": "skyreels",
      "date": "2026-11-04",
      "title": "昆仑万维 SkyReels 全新版本正式上线：聚合 Veo 3.1/Sora 2 等外部模型，五大核心功能齐发",
      "details": [
        "SkyReels 焕新上线，Web 端与移动端 App 同步全面登陆，定位从自研模型平台升级为聚合式 AI 视频创作平台",
        "模型侧聚合 Google Veo 3.1、Sora 2、Runway 及自研 SkyReels V3 等全球多模态模型；SkyReels V3 基于 Multi-modal In Context Learning 框架预训练，支持图片、音频、视频参考生成",
        "五大核心功能：①无限画布，将所有 AI 工具与模型集成于单一创作空间，支持 AI 编辑、Agent Chat 与拖拽三种操作；②Agent 双核系统，含 1 个全能 Super Agent 与 28 位覆盖市场营销、电商、虚拟形象、创意故事的 Expert Agents",
        "③视频模板：近 10 个大类、150 余种模板，支持智能海报、商品 B-Roll、广告大片一键生成，并提供虚拟试穿与商品演示数字人；④数字人：依托 SkyReels V3，为全球首个支持单镜头多人多轮对话的数字人方案；⑤视频延长与风格化：智能叙事延展与高保真风格迁移"
      ],
      "type": "产品升级",
      "source": "https://applet.10100.com/article/64474002",
      "sourceName": "AI信报 / 每经网（昆仑万维官方发布）"
    },
    {
      "competitor": "ltxstudio",
      "date": "2026-11-04",
      "title": "LTX-2 v1.6.0 发布：代码转 Apache 2.0、支持 ProRes 4444 与 IC-LoRA 音频输入，训练与媒体 IO 大幅重构",
      "details": [
        "仓库代码改为 Apache 2.0 许可（LTX-2.5 仍走 LTX-2.x Community License、LTX-2.3 走 LTX-2 Community License）",
        "ICLoraPipeline 支持 audio 输入与 refine_audio，可把源音频冻结为干净目标音频；encode_video 新增 ProRes 4444（RGBA、BT.709、全量 alpha）",
        "新增 encode_media_segments，按 PlaybackSegment 分段增量编码 SDR H.264 / HDR HLG，长视频与 HDR 共用统一容器生命周期",
        "训练侧大改：策略注册 register_strategy、统一 scripts/preprocess.py、checkpoint 改为原子 step_NNNNN 目录、音视频联合训练默认共享噪声等级",
        "模型加载重建为 SimpleBuilder / StreamingBuilder / 分布式 builder 与 ModelRegistry，移除 v_context/a_context 等一批旧接口"
      ],
      "type": "模型更新",
      "source": "https://github.com/Lightricks/LTX-2/releases/tag/v1.6.0",
      "sourceName": "Lightricks GitHub Releases"
    },
    {
      "competitor": "higgsfield",
      "date": "2026-11-03",
      "title": "Higgsfield 上线 Shorts Studio 数字人短视频工具",
      "details": [
        "输入主题或要点生成脚本，并以角色作为 9:16 短视频的出镜者。",
        "可上传动作参考或复用 Explore 的模板，生成 10 秒至 2 分钟的内容。"
      ],
      "type": "新功能",
      "source": "https://higgsfield.ai/creator-hub/changelog",
      "sourceName": "Higgsfield 官网"
    },
    {
      "competitor": "vidu",
      "date": "2026-11-03",
      "title": "Vidu Q4 Preview 新增原生 4K 视频生成",
      "details": [
        "11 月 3 日 Vidu 为 Q4 Preview 模型增加原生 4K 生成能力，用户直接用该模型出片即可获得真 4K 分辨率",
        "官方 Vidu Q4 页面同步标注：参考生视频与图生视频均支持 2K/4K 输出，单次最长 16 秒、最多 15 张参考图与 3 段音色",
        "这是 10 月 27 日 Q4 Preview 提速与画质优化后的又一次能力补齐，延续 10 月 7 日 Q4 Preview 首发的迭代节奏",
        "4K 原生输出面向 AI 短剧、广告营销与影视级素材场景，减少后期放大环节"
      ],
      "type": "模型更新",
      "source": "https://www.aiformortals.co/ai-tools/vidu",
      "sourceName": "AIForMortals Vidu Changelog（Nov 3, 2026）+ Vidu 官方 Q4 页"
    },
    {
      "competitor": "oiioii",
      "date": "2026-11-03",
      "title": "OiiOii 上线「全能复刻」：Opus 5.5 + Seedance 2.5 双模型混合流水线复刻参考视频",
      "details": [
        "新功能「全能复刻」11 月 3 日前后上线：上传原视频、logo、界面截图再加一句自然语言提示，即可产出结构与节奏对齐的复刻成片",
        "流水线按画面内容自动分派模型：真人表演、镜头光影与商品物理质感交由 Seedance 2.5 生成，文字排版、UI 界面与 MG 动效交由 Opus 5.5 写代码并在云端浏览器渲染录制后合成",
        "复刻后原本压缩模糊的文字会被重绘得更清晰，解决多文字画面易糊的问题",
        "实测覆盖网站 UI 动效、MG 动画、商业广告、游戏画面、口播等 6 类视频的批量复刻变体；单条一分钟视频约 1 小时完成，全程无需手动关键帧",
        "同期上线双十一会员权益：7 天内 Seedance 2.5 等 20 款模型不消耗积分"
      ],
      "type": "新功能",
      "source": "https://www.163.com/dy/article/LARJTVBB055659FP.html",
      "sourceName": "网易号「卡尔的AI沃茨」实测（2026-11-03）"
    },
    {
      "competitor": "pixverse",
      "date": "2026-11-03",
      "title": "PixVerse 与 OpenAI 完成深度产品集成：官方插件原生接入 ChatGPT 与 Codex，新增 CLI 与 Canvas",
      "details": [
        "PixVerse 官方插件（PixVerse ChatGPT Plugin）原生接入 ChatGPT 与 Codex，借助 PixVerse 制作规范与质量审核体系，可在对话中完成视频、图像、音频的端到端生产",
        "PixVerse CLI 让 Codex 集中调用视频/图像/音频生成能力，并搭建可复用的标准化流程，满足大规模内容创作",
        "插件新增 Canvas（AI 视频项目工作台）支持，可在 Canvas 中管理、打磨素材，生成并对比多个结果后再转入制作与交付",
        "双方共同推出「从提示词到成片」(Prompt to Production) 创作者教育计划，首场线上研讨会由 OpenAI 应用 AI 工程师 Tyler Ryu 演示完整链路",
        "视频生成从「用户打开网页操作」转向「Agent 可直接调用的能力」，成为 Agent 生态中的原生生产工具"
      ],
      "type": "产品升级",
      "source": "https://www.36kr.com/p/4053451046933640",
      "sourceName": "36氪（爱诗科技 PixVerse × OpenAI 官宣）"
    },
    {
      "competitor": "runninghub",
      "date": "2026-11-03",
      "title": "RunningHub 发布 RH 系列垂直模型与新版 Runow：Agent 驱动创作，约 60% 模型调用由动态路由完成",
      "details": [
        "海马云发布 RH 系列垂直自研模型，主打「AI 生产力系统」：由 Agent + 上下文（行业 know-how 知识库）+ 工具链组成",
        "新版 Runow 将模型偏好设为「自动」后，Agent 按任务自动选择 Skill 与模型，简单任务走小模型、复杂任务走大模型，控制成本",
        "平台约 60% 的模型调用已由智能动态路由完成；知识库由平台与 ComfyUI、LoRA 创作者共建，覆盖建筑、游戏、影视、电商，并将按行业建库",
        "将创作者授权的高维交互轨迹转成强化学习奖励信号用于 RH 系列模型后训练；企业沉淀的 ComfyUI 工作流、LoRA、VI 规范可被 Agent 直接复用",
        "官方称自建工作流沉淀较多的用户留存率接近 100%"
      ],
      "type": "产品升级",
      "source": "https://www.qbitai.com/2026/11/507448.html",
      "sourceName": "量子位"
    },
    {
      "competitor": "luma",
      "date": "2026-11-03",
      "title": "Luma 推出 MCP Connector：可在 ChatGPT / Claude 里直接调用 Luma 创意工作流",
      "details": [
        "发布官方 MCP 连接器，把 Luma 的创意智能与工作流接进 ChatGPT、Claude 等支持 MCP 的 AI 应用，成品图/视频直接回传在对话里",
        "打通 Agent 编排：Luma Agent 可从一个文本提示统筹整条 Campaign 生产，单个素材进、整套素材出",
        "预置工作流含 Product Shots（单品图转成套成品图）、Camera Angles（批量生成新机位）、Background swap（换背景）、Relight Studio（改打光氛围）",
        "同一对话内可先让助手分析上周投放表现，再让 Luma 把赢的素材改机位、改场景、改光线，无需在分析工具与生产工具之间交接"
      ],
      "type": "新功能",
      "source": "https://lumalabs.ai/news/new-luma-mcp",
      "sourceName": "Luma AI News"
    },
    {
      "competitor": "higgsfield",
      "date": "2026-11-02",
      "title": "Higgsfield 上线 Mangaka：从创意或剧本直出漫画、条漫与 Webtoon，并支持 Recreate 复刻",
      "details": [
        "面向漫画、条漫与 Webtoon 的新工具：可从一句创意或一份剧本起步，创建角色、生成章节与页面、编辑结果并导出成书",
        "Recreate 能力可把已有漫画换成自己的角色阵容：用照片替换人物、改标题、并追加提示词做其他改动",
        "起步方式：描述一个创意，或上传带参考素材的剧本；可选风格（黑白漫画、彩色漫画、美漫、条漫）与画幅比例，覆盖 14 种语言",
        "提供自动裁剪等多种生成模式，把 AI 视频平台能力外延到静态连载内容生产"
      ],
      "type": "新功能",
      "source": "https://higgsfield.ai/creator-hub/changelog",
      "sourceName": "Higgsfield 官方 Changelog"
    },
    {
      "competitor": "runninghub",
      "date": "2026-11-02",
      "title": "RunningHub 社区上线 MINIMAX H3 的 Motion Context V2 能力节点",
      "details": [
        "社区工作流节点同步 MINIMAX H3 的 Motion Context V2 版本，可在 ComfyUI 工作流中直接调用",
        "延续 RunningHub「模型与工作流即节点」的更新方式：新模型能力上线后无需等待官方客户端，节点侧即可复现"
      ],
      "type": "模型更新",
      "source": "https://www.runninghub.cn/",
      "sourceName": "RunningHub 官方"
    },
    {
      "competitor": "higgsfield",
      "date": "2026-10-30",
      "title": "Higgsfield 上线 Intone：说话角色口型同步工具，跨场景保持同一音色",
      "details": [
        "面向「会说话的角色」的工具：选角色 + 选场景 + 加语音，直接产出带口型同步的视频，同一音色可跨场景保持一致",
        "角色可上传图片（含用户本人照片），或直接选用 AI Influencer 形象；语音可上传录音或现场生成音频",
        "支持方括号表演提示（如 [smirks]、[short pause]）控制语气与节奏；单次生成语音时长上限 30 秒",
        "输出规格：720p 或 1080p，支持五种画幅比例"
      ],
      "type": "新功能",
      "source": "https://higgsfield.ai/creator-hub/changelog",
      "sourceName": "Higgsfield 官方 Changelog"
    },
    {
      "competitor": "higgsfield",
      "date": "2026-10-30",
      "title": "Ideogram 4.5 Precise Edit 接入 Higgsfield：原分辨率局部精确改图，最高支持 8K",
      "details": [
        "Ideogram 面向定向图像编辑的模型上线 Higgsfield：仅被选中的区域发生变化，且保持原图分辨率",
        "两种模式：整图编辑作用于整张图片、大文件会自动缩放到约 2K；选区编辑只改框选部分，并按上传尺寸返回结果",
        "支持最高 8K 图片；选区限制：每边至少 256px、总面积上限 4.2MP、长宽比上限 6:1",
        "提供从 Very low 到高多档质量可选"
      ],
      "type": "模型更新",
      "source": "https://higgsfield.ai/creator-hub/changelog",
      "sourceName": "Higgsfield 官方 Changelog"
    },
    {
      "competitor": "oiioii",
      "date": "2026-10-29",
      "title": "OiiOii 上线「一键替换素材」：对话式批量替换原片主体、物体与场景，文字/界面/动效均可换",
      "details": [
        "给一段参考视频加替换素材，通过对话即可替换原片里的所有主体、物体与场景，文字、界面、动效也能替换",
        "采用「视频模型 + Coding 模型」组合模式：需要改文字或界面的镜头交给 Code 2 Video 降本提速，需要改画面的镜头用 Seedance 2.5 生成",
        "主打批量复刻爆款：电商/TVC 可复刻广告创意与镜头叙事并换成自家商品模特，游戏影游可替换角色场景，自媒体可替换人物素材",
        "双 11 活动：10.28-11.04 新用户开会员可免费畅用 7 天，并享 Seedance 2.5 等 20 款热门模型折扣"
      ],
      "type": "新功能",
      "source": "https://www.bestblogs.dev/en/article/b2fa71a4ae",
      "sourceName": "BestBlogs（OiiOii 官方活动+功能实测）"
    },
    {
      "competitor": "higgsfield",
      "date": "2026-10-29",
      "title": "Higgsfield 上线 Higgsfield Selected 精选系列：首期 MADSEASON 全开源",
      "details": [
        "Higgsfield 推出 Higgsfield Selected 系列，定期展示平台上的最强作品，首个入选作品为创作者 @dinitrobenzoll 的 MADSEASON",
        "首期作品全开源：每个提示词与全部素材均公开，延续此前工作室短片全开源的策略——成片是广告，公开的项目文件是产品",
        "系列化展示平台社区创作能力，强化公开创作与复刻生态"
      ],
      "type": "产品升级",
      "source": "https://nitter.space/TraffAlex",
      "sourceName": "Nitter AI ART & VISUALS ROUNDUP（转自 @higgsfield_ai）"
    },
    {
      "competitor": "pika",
      "date": "2026-10-29",
      "title": "Pika H3 Flex 上线：后训练 MiniMax H3 的快节奏创作模型",
      "details": [
        "6 步生成（较原 50 步蒸馏提速），快于实时的生成速度：15 秒 768p 同步音频片段仅需约 7 秒 transformer 计算",
        "最多 12 个参考素材（草图、角色卡、产品图、情绪板、声音样本、动作视频），生成与参考一致的多镜头序列",
        "导出 5 个独立音频音轨（对白/音效/音乐等分轨），成片最高 4K",
        "开放权重；发布时位列 DesignArena 文生视频榜单开源模型第 1、总榜第 7",
        "API 同步上线（pika-h3-flex）：5-15 秒、480p/768p、11 种宽高比；1080p/2K/4K 经 Pika Upsampler V1 升格输出"
      ],
      "type": "模型更新",
      "source": "https://pika.art/blog",
      "sourceName": "Pika 官方博客"
    },
    {
      "competitor": "higgsfield",
      "date": "2026-10-28",
      "title": "Cinema Studio 4.0 发布：30 秒 AI 电影场景与导演面板",
      "details": [
        "单次生成最长 30 秒（3.5 版为 15 秒），参考素材最多 50 个（原 9 个，支持图片/视频/Soul Cast 角色与旧版本元素）",
        "新增导演面板：7 种类型（General/Action/Epic/Drama/Comedy/Horror/Noir）、1960s-2020s 年代选择、4 档节奏（Chaotic/Dynamic/Calm/Single Shot）+ Auto、情绪轮以 8 种情绪驱动角色表演、手动布光（颜色/亮度/柔光/角度）+ 光圈 f/1.4-f/11",
        "50+ 色彩预设（原 8）、30+ 运镜预设（原 9，含 POV/机械臂/航拍）、4 种相机类型、5 支光学建模镜头",
        "Forward/Backward Extend 前后扩展（上传视频最长 30 秒）、Edit Video 局部编辑不重生成整段、原生音频同轨生成",
        "支持最高 1080p；API 同步开放（4-30 秒、480p/720p、最多 30 图 + 10 视频 + 10 音频、6 种宽高比）"
      ],
      "type": "产品升级",
      "source": "https://www.prnewswire.com/news-releases/higgsfield-cinema-studio-4-0-gives-ai-filmmakers-more-control-over-every-scene-302921818.html",
      "sourceName": "Higgsfield 官方新闻稿"
    },
    {
      "competitor": "runway",
      "date": "2026-10-27",
      "title": "Runway Ads 上线：自动找到你的下一个爆款广告",
      "details": [
        "读取 Meta、Google、TikTok 上表现最好的素材，为每个投放位生成品牌一致的变体，经用户批准后自动发布",
        "随所有付费计划提供（All Plans）"
      ],
      "type": "新功能",
      "source": "https://runway.com/changelog",
      "sourceName": "Runway 官方更新日志"
    },
    {
      "competitor": "higgsfield",
      "date": "2026-10-27",
      "title": "GPT-6.1 Terra 上线 Higgsfield Supercomputer",
      "details": [
        "OpenAI 快速低成本模型，具备视觉分析与 computer use 能力，适合日常写作、图文读取与多步应用任务",
        "据 OpenAI：速度比 GPT-6 Astra / GPT-6.1 Sol 快 3 倍以上，事实性错误与幻觉少于 GPT-5.6 Terra",
        "入口：Supercomputer → 模型选择器 → GPT-6.1 Terra"
      ],
      "type": "模型更新",
      "source": "https://higgsfield.ai/creator-hub/changelog",
      "sourceName": "Higgsfield 官方更新日志"
    },
    {
      "competitor": "luma",
      "date": "2026-10-27",
      "title": "Luma Agents 内置 Mini-Apps 一键工具上线",
      "details": [
        "Luma 在 Agents 中内置 8 个专用一键工具：Face Swap（换脸）、Camera Angles（多机位角度）、Light Transfer（光传递）、Relight Studio（重打光）、Virtual Try-On（虚拟试穿）、Background Swap（换背景）、Ad Variants（广告变体）、Product Shots（产品图）",
        "遵循「只改指定元素、其余锁定」原则，配合 Layers 图层精准隔离修改区域，避免边缘伪影与风格漂移",
        "Uni-1 驱动图像智能（理解布局、物体、文本与视觉身份），视频侧 Ray 3.2 提供帧级控制与 HDR/EXR 输出",
        "Luma Skills 可将多步工作流保存为可复用的一键工具，官方演示约 10 分钟构建一条完整社媒广告"
      ],
      "type": "新功能",
      "source": "https://lumalabs.ai/news/luma-mini-apps",
      "sourceName": "Luma 官方新闻页"
    },
    {
      "competitor": "hailuo",
      "date": "2026-10-26",
      "title": "FastH3 Omni 开源：MiniMax H3 全能模式支持消费级显卡本地部署",
      "details": [
        "Hailuo_AI 宣布 FastH3 Omni 正式开源，MiniMax H3 现可在消费级显卡上运行",
        "相比此前仅支持文生视频，全能模式支持以图片、视频、音频作为参考，一次生成画面和同步音频，并可控制角色、动作和声音",
        "支持消费级显卡本地部署，进一步降低 AI 视频创作门槛"
      ],
      "type": "模型更新",
      "source": "https://www.me.news/contents/323414",
      "sourceName": "ME News（转自 InFoQ）"
    },
    {
      "competitor": "higgsfield",
      "date": "2026-10-26",
      "title": "Higgsfield Playable 上线：描述即生成可玩手游与可玩广告",
      "details": [
        "输入文字描述或玩法视频，几分钟内生成可在浏览器游玩的手机游戏；支持 8 种类型（Shooter 到 Simulation）、2D/3D/3D Fast、手动或自动模式",
        "无需写代码即可调整难度、玩家、敌人与镜头，可换主角或配色而保持机制不变",
        "企业版 Playable Ads：支持最多 40 张图、1 段视频、20 个音频、3 个可玩素材，导出为单个 ≤5MB HTML 文件，适配 Generic MRAID / Moloco / AppLovin / Google App Campaigns / Unity Ads / Meta / Pangle / Mintegral / Liftoff",
        "Playable 面向所有用户开放（Web / 移动端 / Claude 经 Higgsfield MCP）；Playable Ads 为企业版产品"
      ],
      "type": "新功能",
      "source": "https://higgsfield.ai/creator-hub/changelog",
      "sourceName": "Higgsfield 官方更新日志"
    },
    {
      "competitor": "jimeng",
      "date": "2026-10-26",
      "title": "即梦短剧工作室正式上线",
      "details": [
        "自研剧本模型 DreamScript：多题材剧本生成、剧本爆款诊断、10 万字长篇解析",
        "自研图片模型 Anycook：差异化人物设定、多风格场景搭建，短剧美术专项调校",
        "自研分镜模型 DreamShot：画布/故事板双模式、3D 导演台动态预演、智能预演关键分镜",
        "专属后期：片段重拍、声音重构（人声与背景音分离重配）、智能切镜；重制转绘支持原片智能解构与本地化适配",
        "整合小云雀短剧 Agent 同款能力，同步上线团队版管理（多账号资产与统一积分管理）"
      ],
      "type": "新功能",
      "source": "https://www.toutiao.com/article/7700902799978136106",
      "sourceName": "IT之家（今日头条）"
    },
    {
      "competitor": "xyq",
      "date": "2026-10-25",
      "title": "小云雀并入即梦：剪映系 AI 创作业务整合，保留独立入口",
      "details": [
        "小云雀正式并入即梦智能创作平台，产品入口保留，用户无需切换渠道；即梦已完成小云雀短剧相关能力接入",
        "组织上小云雀运营交由即梦运营和市场负责人统筹，原产品团队保持不变，短剧生产能力持续对外服务",
        "小云雀短剧生产功能暂不受影响，后续能力迭代与即梦体系、剪映 Hub 创作工作台联动，强化剧本-素材-剪辑全链路协同"
      ],
      "type": "产品升级",
      "source": "https://www.163.com/dy/article/LA33DVGM05527PMU.html",
      "sourceName": "IT时代网（网易号）"
    },
    {
      "competitor": "hailuo",
      "date": "2026-10-23",
      "title": "MiniMax 发布 Hailuo 2.3 视频生成模型",
      "details": [
        "运算效率较前代提升 2.5 倍，原生支持 10 秒 1080P 高清视频生成",
        "技术创新包含超写实角色动画系统、物理法则光影反射引擎及多风格适配体系，8K 场景生成中实现镜面反射像素级同步",
        "测试数据显示模型拟真度大幅提升（拟真度超 40%），预计未来几天开放全功能试用",
        "主要应用于影视制作、数字营销及艺术创作领域"
      ],
      "type": "模型更新",
      "source": "https://www.niutoushe.com?p=98156/",
      "sourceName": "牛透社"
    },
    {
      "competitor": "runway",
      "date": "2026-10-23",
      "title": "Runway 上线 App Studio：自然语言构建创意 App",
      "details": [
        "用自然语言描述创意 App，Runway 使用自身模型与品牌文件完成构建并托管",
        "适用于付费计划（Paid Plans）用户"
      ],
      "type": "新功能",
      "source": "https://runway.com/changelog",
      "sourceName": "Runway 官方更新日志"
    },
    {
      "competitor": "higgsfield",
      "date": "2026-10-23",
      "title": "Ideogram Vector 1.0 矢量图形模型上线",
      "details": [
        "支持从提示词或已有图片生成 SVG 矢量 Logo/图标/插画，任意尺寸保持清晰，适用于印刷与缩放",
        "入口：Image → Ideogram Vector 1.0 → Text to SVG / Image to SVG"
      ],
      "type": "模型更新",
      "source": "https://higgsfield.ai/creator-hub/changelog",
      "sourceName": "Higgsfield 官方更新日志"
    },
    {
      "competitor": "higgsfield",
      "date": "2026-10-23",
      "title": "Kimi K3.1 Pro 入驻 Higgsfield Supercomputer",
      "details": [
        "月之暗面开源模型 Kimi K3.1 Pro 上线 Supercomputer 模型选择器",
        "低成本模型，适合长任务处理"
      ],
      "type": "模型更新",
      "source": "https://higgsfield.ai/creator-hub/changelog",
      "sourceName": "Higgsfield 官方更新日志"
    },
    {
      "competitor": "luma",
      "date": "2026-10-23",
      "title": "Luma 平台接入 Kling 4.0 模型",
      "details": [
        "Luma 官方 Product 公告：Kling 4.0 接入 Luma，面向快速动作与大幅镜头运动场景提供生成能力",
        "至此 Kling 4.0 已在 LibTV、Higgsfield、Luma 等多家平台完成接入"
      ],
      "type": "模型更新",
      "source": "https://lumalabs.ai/news",
      "sourceName": "Luma 官方新闻页"
    },
    {
      "competitor": "pixverse",
      "date": "2026-10-23",
      "title": "API 新增 Video Expand 端点与错误详情",
      "details": [
        "Platform Docs 新增 Video Expand endpoint，开放视频扩展能力",
        "新增 Error Details 字段，便于错误诊断与排障"
      ],
      "type": "新功能",
      "source": "https://docs.platform.pixverse.ai/changelog-2394996m0",
      "sourceName": "PixVerse Platform Docs Changelog"
    },
    {
      "competitor": "openart",
      "date": "2026-10-22",
      "title": "OpenArt 上线 Kling 4.0：首/中/尾帧引导 + 最多 10 张参考图，生成与编辑统一模型",
      "details": [
        "OpenArt 宣布 Kling 4.0 上线，可用首帧、中间帧、尾帧引导视频生成，最多使用 10 张参考图",
        "支持文本或帧生成与视频编辑，All-in-One Reference 让一个模型同时完成生成与编辑，降低多工具切换门槛",
        "首中尾帧引导与多参考图能力直接针对长视频生成中的连贯性难题",
        "促销：11 月 20 日前 Pro 与 Wonder 套餐享 50% 折扣"
      ],
      "type": "模型更新",
      "source": "https://radar.suversal.com/event/eb6f7fd5a4bcb",
      "sourceName": "Suversal Radar（OpenArt 官方公告）"
    },
    {
      "competitor": "pixverse",
      "date": "2026-10-22",
      "title": "V6-max 支持文生视频与图生视频",
      "details": [
        "API 新增 V6-max 模型对 Text-to-Video 与 Image-to-Video 工作流的支持"
      ],
      "type": "模型更新",
      "source": "https://docs.platform.pixverse.ai/changelog-2394996m0",
      "sourceName": "PixVerse Platform Docs Changelog"
    },
    {
      "competitor": "sora",
      "date": "2026-10-22",
      "title": "Sora 宣布重大更新：Cameo 扩展至宠物与物体、视频编辑、社交频道与安卓版",
      "details": [
        "10 月 22 日 Sora 负责人 Bill Peebles 通过 X 宣布三大方向更新：Cameo 角色功能从人类扩展至宠物、毛绒玩具等任意物体，并实时展示热门 Cameo",
        "首次引入视频编辑工具：初始版本支持将多段 AI 生成片段拼接为连贯视频，后续将扩展修剪与过渡等高级能力",
        "重构社交体验：面向大学、公司、体育俱乐部等群体推出专属私密社区频道，支持协作内容创作",
        "优化内容审核系统以减少误判，并提升生成速度",
        "安卓版已在 Google Play 开放预注册，正式版即将发布"
      ],
      "type": "产品升级",
      "source": "http://ai-damn.com/zh/sora-announces-major-updates-pets-as-stars-social-channels-android-launch-1761606088683",
      "sourceName": "AI DAMN 报道（Sora 负责人 X 公告）"
    },
    {
      "competitor": "jimeng",
      "date": "2026-10-22",
      "title": "即梦发布 AI 原生动态叙事工作台 Octo（小章鱼）",
      "details": [
        "首推 Vibe Create 共感创作模式：AI 作为创意合伙人，多轮对话梳理起承转合、推敲人设动机，并同步构建剧情节点树",
        "多模态剧本解析：支持上传 PDF 剧本、设定大纲、概念参考图与配乐素材，自动实体抽取与逻辑冲突预警",
        "结构化资产看板 Asset Board：自动沉淀角色、场景与艺术风格资产并作为全局约束注入生成链路，解决跨镜头一致性",
        "深度融合 Seedance 2.0 渲染底座，支持单镜头重抽、运镜微调、局部动态重绘与无限节点画布，可无缝进入时间线编辑器完成终剪"
      ],
      "type": "新功能",
      "source": "https://paooo.com/ai-tool/40271",
      "sourceName": "Prompt语宙 / 夜雨聆风 AI 日报报道"
    },
    {
      "competitor": "higgsfield",
      "date": "2026-10-22",
      "title": "Content Factory 内容工厂上线：主题一键生成完整视频",
      "details": [
        "新工具将 what if 主题直接转化为成品视频：自动完成脚本、角色、带配音场景与剪辑",
        "支持 15 秒至 5 分钟视频，单次运行可生成 1-4 集",
        "内置 50+ 格式预设，也可基于已有视频链接自定义模板",
        "每句旁白独立生成、可单独重录"
      ],
      "type": "新功能",
      "source": "https://higgsfield.ai/creator-hub/changelog",
      "sourceName": "Higgsfield 官方更新日志"
    },
    {
      "competitor": "updream",
      "date": "2026-10-21",
      "title": "Kling 4.0 API 服务在 updream 同步首发上线",
      "details": [
        "10 月 21 日晚间 Kling 4.0 API 服务正式首发上线，并在 updream、爱奇艺纳逗 Pro 等平台同步上线",
        "updream 以此延续「第一时间接入最新模型」的策略，节点式画布可直接调用 Kling 4.0 能力",
        "配合平台既有 Agent 对话助手、SKILL 技能社区与无限画布，形成「最新模型 + 工作流」的组合供给"
      ],
      "type": "模型更新",
      "source": "https://baike.baidu.com/item/updream/67562765",
      "sourceName": "百度百科（updream 词条，引用官方首发信息）"
    },
    {
      "competitor": "libtv",
      "date": "2026-10-21",
      "title": "Kling 4.0 API 服务上线 LibTV",
      "details": [
        "Kling 4.0 API 在 LibTV 上线，创作者可直接调用新一代可灵模型进行创作"
      ],
      "type": "模型更新",
      "source": "https://baike.baidu.com/item/LibTV/67506974",
      "sourceName": "百度百科 LibTV 词条"
    },
    {
      "competitor": "higgsfield",
      "date": "2026-10-21",
      "title": "Kling 4.0 接入 Higgsfield",
      "details": [
        "平台上线 Kling 4.0 模型，可在 Higgsfield 视频工作流中直接调用"
      ],
      "type": "模型更新",
      "source": "https://higgsfield.ai/creator-hub/changelog",
      "sourceName": "Higgsfield 官方更新日志"
    },
    {
      "competitor": "deevid",
      "date": "2026-10-20",
      "title": "DeeVid App 2.6.5 发布：修复若干已知问题",
      "details": [
        "DeeVid App 更新至 2.6.5 版本，主要修复若干已知问题、优化稳定性",
        "延续此前 2.6.x 的移动端迭代节奏（2.6.4→2.6.5 间隔约一个月），未见新增功能点",
        "同期官网主推 DeeVid Agent（全能 AI 导演）与 DeeVid Canvas 编辑画布"
      ],
      "type": "修复",
      "source": "https://4ph.one/13510035",
      "sourceName": "4ph 应用页（ALWAYS RISING PTE. LTD. 版本记录）"
    },
    {
      "competitor": "higgsfield",
      "date": "2026-10-20",
      "title": "全站中文化支持",
      "details": [
        "界面与创作流程全面支持中文，降低中文创作者使用门槛"
      ],
      "type": "产品升级",
      "source": "https://higgsfield.ai/creator-hub/changelog",
      "sourceName": "Higgsfield 官方更新日志"
    },
    {
      "competitor": "higgsfield",
      "date": "2026-10-19",
      "title": "Genjutsu Lite 轻量版上线",
      "details": [
        "轻量化版 Genjutsu 上线，面向快节奏轻量创作场景"
      ],
      "type": "新功能",
      "source": "https://higgsfield.ai/ai/video?model=genjutsu-lite",
      "sourceName": "Higgsfield 模型页"
    },
    {
      "competitor": "higgsfield",
      "date": "2026-10-19",
      "title": "3D Angles（ChatGPT 插件集成）",
      "details": [
        "通过 ChatGPT 插件支持 3D 场景多角度重拍"
      ],
      "type": "新功能",
      "source": "https://higgsfield.ai/creator-hub/changelog",
      "sourceName": "Higgsfield 官方更新日志"
    },
    {
      "competitor": "xyq",
      "date": "2026-10-19",
      "title": "小云雀 AI Agent 3.0 更新：3D 导演台 PRO 与短剧 Agent 10 万字剧本一键成片",
      "details": [
        "据 10 月 19 日初心榜×娱资论坛实录，小云雀 AI 近期更新 Agent 3.0：上线 3D 导演台 PRO，支持 3D 场景构建、运镜设计与预览，并适配本土化剧本与生图模型，面向短片导演工作流",
        "新增动手前确认、修改记录与版本回退、项目记忆等协作机制，可沉淀创作上下文",
        "与剪映资产、分镜、提示词体系连通，导演可在创作流程中复用剪映生态素材",
        "短剧 Agent 支持 10 万字剧本解析、一键生成短剧成片（官网称行业首个 Seedance 2.5 短剧 Agent），大幅降低短剧制作门槛"
      ],
      "type": "产品升级",
      "source": "https://xyq.jianying.com/",
      "sourceName": "小云雀官网 / 搜狐·初心榜论坛报道"
    },
    {
      "competitor": "hailuo",
      "date": "2026-10-17",
      "title": "Hailuo02 模型重磅更新：1080P 高清画质与 10 秒超长镜头",
      "details": [
        "支持 1080P 高清画质输出",
        "支持 10 秒超长镜头视频生成",
        "视频动态效果更卓越，指令响应能力增强"
      ],
      "type": "模型更新",
      "source": "https://www.mfunz.com/soft/13025.html",
      "sourceName": "应用商店更新日志"
    },
    {
      "competitor": "pika",
      "date": "2026-10-16",
      "title": "Pika 插件接入 ChatGPT",
      "details": [
        "Pika x ChatGPT 插件扩展上线：40+ 创意应用与 100+ 生成媒体模型（图像、视频、声音）",
        "无需离开对话即可完成创作"
      ],
      "type": "新功能",
      "source": "https://pika.art/blog",
      "sourceName": "Pika 官方 Blog"
    },
    {
      "competitor": "jimeng",
      "date": "2026-10-16",
      "title": "即梦学院教程栏目上线",
      "details": [
        "官方全新教程栏目《即梦学院》上线，首期讲解 Seedance 2.5 多模态参考的使用要点"
      ],
      "type": "产品升级",
      "source": "https://weibo.com/u/7902366905",
      "sourceName": "即梦AI 官方微博"
    },
    {
      "competitor": "higgsfield",
      "date": "2026-10-16",
      "title": "Higgsfield Academy 新增入门课程：AI Creation: First Steps",
      "details": [
        "Higgsfield Academy 上线新入门课程 AI Creation: First Steps，面向新手创作者讲解从提示词到成片的完整流程，帮助用户快速上手平台核心能力"
      ],
      "type": "产品升级",
      "source": "https://higgsfield.ai/creator-hub/changelog",
      "sourceName": "Higgsfield 官方更新日志"
    },
    {
      "competitor": "higgsfield",
      "date": "2026-10-15",
      "title": "FLUX 3 Video Upscaler 更新：Higgsfield 视频放大能力升级",
      "details": [
        "Higgsfield 更新 FLUX 3 Video Upscaler，视频放大模型能力升级，可为生成或导入素材提供更高分辨率的增强输出"
      ],
      "type": "模型更新",
      "source": "https://higgsfield.ai/creator-hub/changelog",
      "sourceName": "Higgsfield 官方更新日志"
    },
    {
      "competitor": "higgsfield",
      "date": "2026-10-15",
      "title": "Higgsfield Community 公开社区页面上线",
      "details": [
        "Higgsfield 上线公开社区页面 Community，面向创作者开放交流与作品分享空间，可与官方及社区成员互动"
      ],
      "type": "新功能",
      "source": "https://higgsfield.ai/creator-hub/changelog",
      "sourceName": "Higgsfield 官方更新日志"
    },
    {
      "competitor": "runway",
      "date": "2026-10-15",
      "title": "Runway MCP 双更新：Mirelo SFX 2.0 音效生成与 BiRefNet v2 背景移除",
      "details": [
        "Mirelo SFX 2.0 上线 Runway MCP：给 Agent 一段素材并描述期望声音（脚步声、环境氛围等），即可生成独立音轨用于剪辑",
        "BiRefNet v2 背景移除上线 Runway MCP：自动检测前景主体并去除背景，方便准备产品图、插画等素材用于排版与合成"
      ],
      "type": "新功能",
      "source": "https://runway.com/changelog",
      "sourceName": "Runway 官方更新日志"
    },
    {
      "competitor": "kling",
      "date": "2026-10-15",
      "title": "Kling 4.0 正式全量上线：30 秒原生直出 + 10-bit HDR + 15 项全能参考，接入 MCP/CLI",
      "details": [
        "10 月 15 日晚可灵 AI 宣布 Kling 4.0 正式全量上线 klingai.com：以「真实、可控、专业」为核心升级方向，聚焦高动态、强运镜的视频创作场景",
        "大幅动态与复杂运镜更稳定：高速运动、连续动作、跟拍、环绕等大幅镜头运动画面稳定连贯，AI 视频生成迈向「生产级交付」",
        "视听品质升级：支持最高 4K、1080p 的 10-bit HDR 格式输出与 21:9 超宽画幅，支持高品质音频与双通道立体声，声音纵深更接近同期声",
        "单次原生生成时长提升至最长 30 秒，支持长镜头与连续叙事；提示词输入上限提升至 8000 tokens，引入导演思维自动扩写补充",
        "全能参考单次最多组合 15 项素材（图片 10 张 + 视频 5 段 + 主体 7 个），支持最多 10 张关键帧自由设定关键画面节点；创意复刻升级，视频续拍最长可延展至 2 分钟",
        "支持中、英、日、韩、西、葡、德、法、印地语等多语种语言，以及北京话、粤语、东北话、四川话、美式/英式英语等多口音方言，可生成多语种文字、Emoji 与 Logo",
        "同步接入可灵 MCP 与 CLI，创作者可通过 AI Agent 调用全能参考、关键帧生视频等能力；面向企业客户与开发者的 API 服务将于近期开放"
      ],
      "type": "模型更新",
      "source": "https://www.163.com/dy/article/L9BMQ6UI0511B8LM.html",
      "sourceName": "IT之家 / 可灵AI 官方"
    },
    {
      "competitor": "jimeng",
      "date": "2026-10-15",
      "title": "即梦AI App 2.3.8 更新：Seedance 2.5 模型上线，30 秒超长视频直出",
      "details": [
        "即梦AI App 发布 2.3.8 版本（2026-10-15）",
        "全新 Seedance 2.5 模型上线，支持 30 秒超长视频原生直出",
        "延续即梦 AI 图片/视频创作链路，持续优化生成体验"
      ],
      "type": "产品升级",
      "source": "https://appmagic.rocks/iphone/dreamina-ai-imageandvideo-maker/6503676563",
      "sourceName": "AppMagic 版本记录"
    },
    {
      "competitor": "runway",
      "date": "2026-10-14",
      "title": "Fish Audio Drama 3 上线 Runway MCP：脚本转情感化配音",
      "details": [
        "Fish Audio Drama 3 现已在 Runway MCP 可用：将脚本转换为富有表现力的配音，提供 7 种声音及耳语、笑声、戏剧时刻等表演提示词控制"
      ],
      "type": "新功能",
      "source": "https://runway.com/changelog",
      "sourceName": "Runway 官方更新日志"
    },
    {
      "competitor": "jimeng",
      "date": "2026-10-14",
      "title": "即梦 AI 3.0 全球发布：文生图/视频 3.0 系列 2K 直出，精准英文排版与多镜头叙事",
      "details": [
        "即梦 AI 3.0 正式全球上线（Jimeng AI 3.0 Global Launch）：文本到图像与视频生成技术大规模扩展至国际市场，支持 2K 分辨率直出、超写实纹理",
        "文生图 3.0 针对海报设计强化图文排版、艺术字体与文字准确性；文生图 3.1 进一步提升画面整体美感、色彩光影与构图；图生图 3.0 智能参考支持精准局部编辑并完整保留人物特征",
        "英文文字生成与字体控制表现突出，精准英文排版能力超越此前中文版表现，社交媒体讨论热度高",
        "视频 3.0 支持专业级可控运镜与 1080P 高清渲染；视频 3.0 Pro 新增多镜头叙事能力（按文本指令自动完成镜头切换、动作与运动轨迹衔接），支持纯文本与首帧+文本两种模式",
        "海外模型聚合平台 POE 同步上线即梦 3.0 图像模型与 Seedance 1.0 Lite 视频模型，字节系模型加速出海"
      ],
      "type": "模型更新",
      "source": "https://www.aibase.com/search/Jimeng%203.0&type=0",
      "sourceName": "AIBase / 即梦AI 官方"
    },
    {
      "competitor": "tapnow",
      "date": "2026-10-14",
      "title": "TapNow 应用市场上线 Astra 6 Studio，画布新增样片模式、节点堆叠与批量下载",
      "details": [
        "应用市场新增 Astra 6 Studio：可按创作方向选择 3D 预演、动效设计、深度影视或时装等玩法，打开条目查看输入/输出与限制后可直接在对话中试用",
        "Seedance 2.5 视频节点新增样片模式：先用 480P 验证动作、构图与素材，满意后一键生成 1080P 正式片，样片与正式片分别保留在画布上",
        "深度影视工坊支持重拍镜头：加入动作源视频并提供角色、场景、服装或道具参考，先生成可复用深度动作再按参考素材重拍镜头",
        "画布节点支持堆叠（最多 50 个节点收成一叠）、批量生成结果可选堆叠/铺开排列、重新生成不再覆盖原结果；批量下载可将多个媒体节点打包导出",
        "上线分镜预演应用：开拍前把剧本拆成可预演的镜头、动作、节奏与转场；MiniMax H3 Max 高速视频生成（5-15 秒、480P/768P 原生音频）、Seed audio 1.0 图片参考同步上线"
      ],
      "type": "产品升级",
      "source": "https://docs.tapnow.ai/changelog",
      "sourceName": "TapNow 官方更新日志"
    },
    {
      "competitor": "pollo",
      "date": "2026-10-14",
      "title": "Pollo AI 推出 Pollo Recast：用自定义角色、产品与场景整段重构爆款视频",
      "details": [
        "Pollo Recast 定位为「整段视频复刻」，区别于只改一层的动作迁移、风格迁移、换脸工具，保留原片的动作、节奏与运镜",
        "把原视频的演员、产品、场景替换为用户自有素材，适配短视频与广告的批量再创作",
        "官方称面向创作者、营销人员与品牌方，用于把已验证的爆款模板复用到自家产品线"
      ],
      "type": "新功能",
      "source": "https://news.taiwannet.com.tw/news/223606/pollo-ai-launches-pollo-recast-to-recreate-any-video-with-custom-characters-products-and-scenes.html",
      "sourceName": "PR Newswire / 台灣產經新聞網"
    },
    {
      "competitor": "tapnow",
      "date": "2026-10-13",
      "title": "图片实时重打光预览与导出上线",
      "details": [
        "Relight 支持拖动光源实时预览，调整亮度、色温与轮廓光",
        "可直接导出预览为新画布图片，导出不消耗 Tapies",
        "重新处理光照仍走模型，按估算消耗 Tapies，原图保持不变"
      ],
      "type": "新功能",
      "source": "https://docs.tapnow.ai/en/docs/changelog",
      "sourceName": "TapNow 官方 changelog"
    },
    {
      "competitor": "higgsfield",
      "date": "2026-10-13",
      "title": "Higgsfield 上线 Wan 3.0 限免福利：订阅用户 7 天无限生成，API 六折至 10 月底",
      "details": [
        "订阅用户（Pro 及以上，月付/年付均可）可免费畅用 Wan 3.0 与 Wan 3.0 Prime 一周：片段最长 30 秒、最高 1080p，共享队列生成",
        "活动期间从 Basic/Starter 升级至更高档位的用户，7 天免费期从升级时刻起算",
        "开发者侧 API 享 60% 折扣，优惠持续至 2026 年 10 月 31 日，活动结束后恢复标准费率；折扣适用于所有 API 用户",
        "入口：Video → 模型选择器 → Wan 3.0；开发者可查阅 Higgsfield API 计价页"
      ],
      "type": "产品升级",
      "source": "https://higgsfield.ai/creator-hub/changelog",
      "sourceName": "Higgsfield 官方更新日志"
    },
    {
      "competitor": "higgsfield",
      "date": "2026-10-13",
      "title": "Higgsfield 接入 GPT-6 Astra：AI 视频时长上限从 1 分钟提升至 10 分钟以上",
      "details": [
        "Higgsfield 与 OpenAI 达成最新合作进展：接入 GPT-6 Astra 后，平台支持生成的 AI 视频时长上限从 1 分钟提升至 10 分钟以上；GPT-6 Astra 支持创意智能体调用外部工具，用于维持长视频在角色、场景和视觉细节上的一致性",
        "同步集成 GPT-Image-2.5：可在图像上稳定渲染可读文字与信息图，帮助小型企业以较低成本生成宣传素材",
        "披露下一阶段方向：基于 GPT-Live-1 探索「语音到视频」创作，用户口头描述创意，由 AI 理解语音意图并实时生成视频内容",
        "团队已将相关流程用于近 50 万订阅者的 YouTube 频道，借助 GPT-6 Astra 生成超 10 分钟的教学视频"
      ],
      "type": "产品升级",
      "source": "https://i.ifeng.com/c/8xD0UihPjzS",
      "sourceName": "IT之家 / OpenAI 官方公告"
    },
    {
      "competitor": "runway",
      "date": "2026-10-12",
      "title": "Seedream 5.0 Flash 上线 Runway MCP：1K/2K 文生图与参考图生图",
      "details": [
        "Seedream 5.0 Flash 现已在 Runway MCP 上线：支持从文本生成 1K 或 2K 图像，也可基于最多 10 张参考图生成"
      ],
      "type": "模型更新",
      "source": "https://runway.com/changelog",
      "sourceName": "Runway 官方更新日志"
    },
    {
      "competitor": "luma",
      "date": "2026-10-12",
      "title": "Luma 上线 Relight Studio：图片重打光工具，无需重新生成场景",
      "details": [
        "Luma 应用新增 Relight Studio（10 月 12 日公布）：可对已有图片重新打光，拖拽柔光箱、聚光灯或天光并调整颜色、亮度、角度与阴影边缘，无需重新生成画面",
        "面向摄影与广告场景，可与 Product Shots 等图像工具组合使用"
      ],
      "type": "新功能",
      "source": "https://lumalabs.ai/",
      "sourceName": "Luma 官网 / TechPilot 评测"
    },
    {
      "competitor": "tapnow",
      "date": "2026-10-12",
      "title": "TapNow Desktop（CreativeOS）桌面版上线：将链式创作工作流带入本地桌面环境",
      "details": [
        "TapNow Desktop 正式上线：把 CreativeOS 从浏览器端扩展为 macOS 桌面应用（Mac Informer 收录），支持本地素材直接接入创意工作区",
        "链式创作步骤覆盖生成、版式与动效全链路：每个步骤可独立选择模型，集成 Veo、Kling、GPT、Midjourney、Runway 等主流模型",
        "支持可复用工作流与商用输出，社区项目可打开并二次改编；安卓端 v1.0.0 同步更新"
      ],
      "type": "产品升级",
      "source": "https://agihunt.info/p/1a02518f8503cc318bb2ed34ab2",
      "sourceName": "AGI Hunt / Mac Informer"
    },
    {
      "competitor": "xyq",
      "date": "2026-10-10",
      "title": "小云雀AI 更新至 1.5.3：创作链路持续打磨，多端数据互通",
      "details": [
        "App 更新至 1.5.3 版本（2026-10-10 联想应用商店收录，PC 版同步更新）",
        "延续短剧创作方向，覆盖智能成片（15-60 秒爆款短视频）、数字人口播、AI 图片/海报设计、智能换背景、照片说话、一镜到底、短剧批量生成（短剧 Agent）与爆款视频参考复刻",
        "支持多端数据互通：手机、网页端数据同步，一键分享到抖音等平台；依托字节自研大模型，所有功能免费无使用限制"
      ],
      "type": "产品升级",
      "source": "https://act.mbgstore.lenovo.com.cn/redsea/com.commercepro.and?cate_code=1_2561_921&num=5",
      "sourceName": "联想应用商店版本记录"
    },
    {
      "competitor": "runway",
      "date": "2026-10-09",
      "title": "Runway 推出 Project Credit Caps：项目额度上限管控（企业版）",
      "details": [
        "Workspace 管理员可为任意项目设置额度上限，为每个团队或客户分配独立预算",
        "成员创作时可实时看到剩余额度，达到上限后生成自动暂停；需联系客户团队开通"
      ],
      "type": "产品升级",
      "source": "https://runway.com/changelog",
      "sourceName": "Runway 官方更新日志"
    },
    {
      "competitor": "libtv",
      "date": "2026-10-09",
      "title": "LibTV 1.5 发布：TV Director 剧本创作 + 导演分身 + 角色造型室 + 3D 虚拟影棚",
      "details": [
        "TV Director（升级版 Agent）上线：支持爆款预设开始原创、上传故事改编、剧本原创三种模式，一句话或一个想法即可自动补全情节、人物与细节，支持手动/自动两种生成模式",
        "内置剧本评审角色：剧本生成结束后介入，指出不足并给出修改建议（剧本医生），排查伏笔与冲突",
        "导演分身：将剧情、TVC 广告、悬疑短剧、口播带货、动画剧情、纪录片、卡点 MV 等不同内容类型的导演方法封装为可直接调用的能力，指导景别、机位、剪辑节奏与运镜",
        "角色造型室：可微调脸型、年龄、身材、服装乃至疤痕等局部参数，保存专属音色角色卡并在后续创作中复用，保障长篇创作的角色资产一致性",
        "3D 虚拟影棚：支持机位摆放与手绘路径预演运镜，低成本验证镜头方案；全能创作模式确定剧本后一键进入分镜、视频到成片的自动生成流程，全程可随时介入修改"
      ],
      "type": "产品升级",
      "source": "https://news.qq.com/rain/a/20261009A04VYS00",
      "sourceName": "腾讯新闻（LibTV 1.5 实测）"
    },
    {
      "competitor": "jimeng",
      "date": "2026-10-09",
      "title": "即梦AI App 10 月版本更新（v2.3.3/v2.3.4）：智能光影重构、图像引擎提速与界面重构",
      "details": [
        "连续发布 v2.3.3、v2.3.4 版本（现最新 v2.3.7）：新增智能光影重构与智能故事分镜模板，一键生成多场景连贯画面",
        "视频引擎提速：1080P 渲染效率提升约 40%，支持多片段无缝衔接；图像生成引擎深度优化，毫秒级响应与超高清细节渲染，支持多风格一键切换",
        "素材库分类重构并新增国风、赛博朋克等热门风格标签；界面全面重构更符合直觉，修复部分设备导出闪退问题，稳定性提升（崩溃率下降约 80%）"
      ],
      "type": "产品升级",
      "source": "https://m.fxxz.com/mipf/740211.html",
      "sourceName": "飞翔资源网（fxxz）版本记录"
    },
    {
      "competitor": "pixverse",
      "date": "2026-10-09",
      "title": "PixVerse Growth Studio 集成 Meta Catalog Product Video：全商品目录规模化生成产品视频广告",
      "details": [
        "Growth Studio 与 Meta Catalog Product Video（CPV）打通：商家可从完整商品目录（而非仅畅销款）选取商品，基于商品 URL/目录条目批量生成产品专属视频广告",
        "支持配置目标市场、语言、版位、画幅比例与格式后批量生成；可从优质概念继续生成变体，适配 Facebook、Instagram、Advantage+ 等目录驱动广告活动",
        "提供网页端工作流与 API 两种方式；生成素材先经质量初检再交付商家终审，商家保留最终审批与平台合规责任"
      ],
      "type": "新功能",
      "source": "https://pixverse.ai/en/blog/pixverse-growth-studio-meta-catalog-product-video",
      "sourceName": "PixVerse 官方 News"
    },
    {
      "competitor": "hailuo",
      "date": "2026-10-09",
      "title": "海螺 AI App v4.21.0 发布：品牌视觉焕新并推出全新订阅 M Plan",
      "details": [
        "海螺 AI App 更新至 v4.21.0（2026-10-09）：品牌视觉全面焕新",
        "同步上线全新订阅品牌 M Plan，与 MiniMax 平台订阅体系打通"
      ],
      "type": "产品升级",
      "source": "https://www.iuuu9.com/app/com.xproducer.yingshiai",
      "sourceName": "爱悠久网 App 版本记录"
    },
    {
      "competitor": "pixverse",
      "date": "2026-10-08",
      "title": "PixVerse × OpenAI 启动 Prompt to Production：ChatGPT 指挥中心直出成片，插件新增 Canvas 支持",
      "details": [
        "PixVerse 与 OpenAI 联合发起 Prompt to Production 教育计划：两场线上研讨会（10/29 US、10/30 APAC）+ 官方 YouTube 系列视频，演示 ChatGPT + PixVerse 插件从创意简报、镜头清单到成片的完整工作流",
        "PixVerse 插件原生支持 ChatGPT 与 Codex，内置生产 playbook 与质量检查；PixVerse CLI 可将 Codex 变成 AI 内容工作室，支持规模化可复用工作流",
        "插件新增 Canvas 支持：AI 视频项目工作台，集中组织与迭代创意资产、生成对比多个结果并直接进入生产交付"
      ],
      "type": "产品升级",
      "source": "https://pixverse.ai/en/blog/pixverse-openai-prompt-to-production",
      "sourceName": "PixVerse 官方 News"
    },
    {
      "competitor": "higgsfield",
      "date": "2026-10-08",
      "title": "Higgsfield 推出 Katana：Claude 中的一键视频编辑 Skill（Aura Farming / Motion / Clipping）",
      "details": [
        "Katana 是 Higgsfield 为 Claude 打造的新 Skill：从一张参考照片出发，以 Aura Farming、Motion、Clipping 等风格生成视频编辑，基于 Higgsfield 模型通过 MCP 运行",
        "提供预设库（三分类，可在官网与 Claude 中使用）；单次编辑最多 5 张参考图（角色/产品/服装），可开启 Prompt 描述调整结果",
        "支持社区共享自定义预设（3-30 秒运动视频 + 最多 40 张图），入口：Katana 页面选预设 → 上传图片 → 在 Claude 中 Recreate，或直接让 Claude 生成产品编辑"
      ],
      "type": "新功能",
      "source": "https://higgsfield.ai/creator-hub/changelog",
      "sourceName": "Higgsfield Changelog"
    },
    {
      "competitor": "deevid",
      "date": "2026-10-08",
      "title": "DeeVid App 2.6.4 发布：修复若干已知问题，优化稳定性",
      "details": [
        "App 更新至 2.6.4 版本（2026-10-08 上线）",
        "本次更新以修复若干已知问题为主，提升稳定性与使用体验"
      ],
      "type": "修复",
      "source": "https://deevidai-video-generator.apk.cafe/",
      "sourceName": "APK Cafe 版本记录"
    },
    {
      "competitor": "luma",
      "date": "2026-10-08",
      "title": "Luma Dream Machine 应用 v25：新增 Try-On & Swap 换装/换脸/换风格",
      "details": [
        "Luma Dream Machine Android 应用更新至 v25，上线 Try-On & Swap：上传本人照片 + 参考图（可选背景）即可一键生成新造型",
        "支持面部/头部互换（Face & Head Swaps），可尝试不同人脸、肖像与创意变体",
        "支持换装、换发型、换胡型等新风格探索；同步优化 UI、稳定性与性能"
      ],
      "type": "新功能",
      "source": "https://apkpure.net/luma-dream-machine/com.luma.ai.dream.machine/download",
      "sourceName": "APKPure 版本记录"
    },
    {
      "competitor": "luma",
      "date": "2026-10-08",
      "title": "Luma × Claude Motion 集成：Anthropic 动画工具一键接入 Luma，Ray/Uni 模型补全成片",
      "details": [
        "Luma 与 Anthropic 宣布合作：Claude Motion 生成的动画（文字、图表、形状与图片动态演示）可直接通过 MCP 连接在 Luma 中打开",
        "创作者可在 Luma 中保持原有动态的同时重绘风格，并按 9:16、1:1、4:3、21:9 重构画面，或让 Luma Agent 生成更多版本",
        "Claude Motion 现处于 Beta（Claude Team/Enterprise 计划），Luma 提供 Ray、Uni 视频生成模型将动画扩展为最终视频文件"
      ],
      "type": "产品升级",
      "source": "https://lumalabs.ai/news/Luma-Claude-Motion-Launch-Partnership",
      "sourceName": "Luma 官方 News"
    },
    {
      "competitor": "pixverse",
      "date": "2026-10-07",
      "title": "PixVerse 插件：聊天框内直接出片，视频生成搬进对话（灰度测试中）",
      "details": [
        "推出 PixVerse 聊天插件：无需离开对话窗口即可生成视频，支持文字描述、图片或视频参考三种输入方式",
        "生成前即可指定模型、时长、分辨率与画面比例，避免生成后反复调整参数",
        "官方操作路径四步完成：选中插件 → 描述场景/添加素材 → 配置规格 → 开始生成；目前处于灰度测试阶段"
      ],
      "type": "新功能",
      "source": "https://www.163.com/dy/article/L8M05SVA05561FZI.html",
      "sourceName": "网易科技"
    },
    {
      "competitor": "vidu",
      "date": "2026-10-07",
      "title": "Vidu 发布 Q4 Preview：下一代旗舰音视频模型公开预览，创作成本降至 $0.014/秒",
      "details": [
        "生数科技正式发布 Q4 Preview，为其下一代旗舰表达型音视频模型的首个公开预览",
        "在角色表演、运镜与视觉特效上显著提升：更细腻的面部表情、情绪、肢体动作与声音协调",
        "支持最多 15 张图像参考、3 条音频参考，2K/4K 输出并支持 10-bit 色深",
        "起售价 $0.014/秒，面向独立创作者、小型工作室与制作团队，降低旗舰级 AI 视频创作门槛"
      ],
      "type": "模型更新",
      "source": "https://www.prnewswire.com/news-releases/vidu-launches-q4-preview-making-flagship-ai-video-creation-accessible-to-everyone-302901266.html",
      "sourceName": "PR Newswire"
    },
    {
      "competitor": "pika",
      "date": "2026-10-06",
      "title": "Pika 上线 Nano Banana 2.1：Google 图像模型 4K 编辑、掩码编辑与更强主体一致性",
      "details": [
        "Google 发布 Nano Banana 2.1，新增掩码编辑（mask editing）、更强主体一致性并修复若干问题",
        "输出规格提升至最高 4K，同时价格更低；通过 API 提供，并上线 Pika、Higgsfield、ElevenCreative 等平台"
      ],
      "type": "模型更新",
      "source": "https://www.ai-primer.com/creative/stories/nano-banana-2-1-creative-platform-launch",
      "sourceName": "AI Primer"
    },
    {
      "competitor": "higgsfield",
      "date": "2026-10-06",
      "title": "Higgsfield 上线 Nano Banana 2.1：Google 图像模型支持 4K 编辑与掩码编辑",
      "details": [
        "Nano Banana 2.1 在 Higgsfield 平台上线：新增掩码编辑、更强主体一致性，输出最高 4K 且价格更低",
        "与 Pika、ElevenCreative 等平台同步接入该模型"
      ],
      "type": "模型更新",
      "source": "https://www.ai-primer.com/creative/stories/nano-banana-2-1-creative-platform-launch",
      "sourceName": "AI Primer"
    },
    {
      "competitor": "higgsfield",
      "date": "2026-10-06",
      "title": "Higgsfield Ad Multiplier：一条广告参考视频，批量复刻自有产品/演员/场景的广告变体",
      "details": [
        "Ads Studio 新增 Ad Multiplier 可视化界面：上传参考广告，自动保留原片结构并替换为你指定的产品、演员、地点、脚本、钩子或 CTA",
        "可在提示词中用 @ 引用附件素材；支持反复尝试不同钩子与 CTA，无需重新上传参考",
        "参考输入：1 条 4-30 秒视频 + 最多 20 张图片；输出 480p/720p/1080p"
      ],
      "type": "新功能",
      "source": "https://higgsfield.ai/creator-hub/changelog",
      "sourceName": "Higgsfield Changelog"
    },
    {
      "competitor": "pixverse",
      "date": "2026-10-04",
      "title": "PixVerse 上线广告变体插件 PixVerse Ad Variants：一段广告自动生成多平台变体",
      "details": [
        "推出「广告变体」插件：上传一条广告视频后，可自动生成适配不同市场/平台/受众的多个变体版本",
        "支持替换人物、服装、产品、背景等元素，同时保持原片构图、镜头运动、节奏与灯光不变",
        "可按目标市场（如美国、日本）、季节或受众需求批量产出广告素材，适合营销与电商团队规模化投放"
      ],
      "type": "新功能",
      "source": "https://www.163.com/dy/article/L8E8BPR205561FZH.html",
      "sourceName": "PixVerse 官方 X / 网易科技"
    },
    {
      "competitor": "pika",
      "date": "2026-10-03",
      "title": "Pika 重构视频创作体验：全新 Video Studio 与直接模型选择双入口",
      "details": [
        "Pika 对视频创作体验做整体重设计，提供两种生成方式：全新 Video Studio 面向直接产出（从短片段到最长 30 秒多镜头作品），另设直接创建模式支持显式选择具体生成模型",
        "将视频、图像、声音工具整合进单一界面；模型菜单聚合 Seedance 2.5、Pika 2.5、GPT Image 2.5、Grok Imagine 1.5、Nano Banana 2、MiniMax H3 等",
        "默认自动路由按任务匹配最佳模型，专业用户可锁定特定模型保证结果可复现性"
      ],
      "type": "产品升级",
      "source": "https://headsupai.io/ai-news-and-updates/pika",
      "sourceName": "HeadsUpAI / Pika 官网"
    },
    {
      "competitor": "higgsfield",
      "date": "2026-10-03",
      "title": "Higgsfield 修复 Seedance 视频生成失败问题",
      "details": [
        "修复部分用户使用 Seedance 模型时视频生成失败的问题",
        "同步更新电影节（Film Festival）投稿截止日期相关信息"
      ],
      "type": "修复",
      "source": "https://higgsfield.ai/creator-hub/changelog",
      "sourceName": "Higgsfield Changelog"
    },
    {
      "competitor": "xyq",
      "date": "2026-10-03",
      "title": "小云雀AI App 1.3.8 更新：创作体验优化升级",
      "details": [
        "App 发布 1.3.8 版本，创作过程体验优化升级，使用更省心",
        "延续短剧创作方向，继续打磨剧本、分镜到成片的创作链路"
      ],
      "type": "产品升级",
      "source": "https://apps.apple.com/cn/app/id6746231056",
      "sourceName": "App Store 小云雀页面"
    },
    {
      "competitor": "pika",
      "date": "2026-10-02",
      "title": "Pika 上线 40+ 任务专用创作 Apps：Camera Director、Color Grade、Podcast Video、Product Ad 等",
      "details": [
        "Pika 推出 40+ 个针对具体创作任务的应用（apps），覆盖精修到完整视频广告：Camera Director（上传片段生成多机位替代镜头并保持原场景）、Color Grade（参照/预设/手动三模式调色，可为黑白素材上色）、Podcast Video（双人播客对谈自动编排）、Product Ad（商品图+创意简报直接生成广告）",
        "更多配套工具：Video Studio（短片至 30 秒多镜头视频）、Extend Video（延长已有片段）、Pika Soundtrack（按画面配乐/环境音/Foley）、Edit Image（元素替换/移除/重绘）、Character Studio、Image Studio、Product Shot",
        "同步接入 Ideogram 4.5 图像编辑：选区 + 文字指令局部修改，保留周边细节；开发者可经 Pika API club 自助接入，一键密钥覆盖图像、视频、音频、语音、字幕、配音、放大等操作"
      ],
      "type": "新功能",
      "source": "https://www.ai-primer.com/creative/stories/pika-creative-apps-launch",
      "sourceName": "AI Primer / Pika 官方"
    },
    {
      "competitor": "luma",
      "date": "2026-10-02",
      "title": "Luma 发布 Dream Machine 2.0：Uni-1 分层编辑 + Ray 3.2 原生 1080p HDR/16-bit EXR",
      "details": [
        "Luma 正式发布 Dream Machine 2.0：引入 Uni-1 驱动的分层编辑（Layer-based Editing），可在保留已批准画面的基础上仅修改特定元素（如标题、产品），解决重生成导致的上下文丢失问题",
        "全新 Ray 3.2 引擎支持原生 1080p HDR 与 16-bit EXR 输出，兼容 ACES2065-1 专业色彩空间，可直接进入 DaVinci Resolve 等专业后期管线",
        "新增多关键帧序列与 Motion Transfer 动作迁移；通过 Skills 跨项目复用工作流，生产公司前期制作成本可降低 60-85%"
      ],
      "type": "模型更新",
      "source": "https://adk.wang/news/dream-machine-v2-unified-editing",
      "sourceName": "ADK.wang（译自 Dream Machine 官方）"
    },
    {
      "competitor": "higgsfield",
      "date": "2026-10-02",
      "title": "Higgsfield 推出 AI Influencer：一键创建专属 AI 网红并接入任意热点趋势",
      "details": [
        "发布 AI Influencer 功能：创建专属 AI 网红形象并带入任意流行趋势/挑战中创作内容",
        "由 Genjutsu 驱动，支持在 Higgsfield 平台与 ChatGPT 扩展中使用",
        "新用户提供最多 5 次免费生成体验"
      ],
      "type": "新功能",
      "source": "https://launcharchive.ai/companies/higgsfield-ai",
      "sourceName": "Higgsfield 官方 X / Launch Archive"
    },
    {
      "competitor": "runway",
      "date": "2026-10-02",
      "title": "Runway Agent 新增 Seedance 2.5 草稿模式（Draft Mode）：480P 快速草稿 + 生成后增强",
      "details": [
        "Agent 现可使用 Seedance 2.5 Draft mode 生成，快速产出 480P 草稿并支持生成后增强",
        "以更低成本更快迭代与修正生成结果，Draft 模式自动推荐并可一键开关",
        "所有计划可用（All Plans）"
      ],
      "type": "新功能",
      "source": "https://runway.com/changelog",
      "sourceName": "Runway Changelog"
    },
    {
      "competitor": "runway",
      "date": "2026-10-02",
      "title": "Runway MCP 接入 Ideogram 4.5 图像模型",
      "details": [
        "Ideogram 4.5 现已在 Runway MCP 中支持，可将图像生成能力直接引入 MCP 工作流",
        "面向付费计划用户开放（Paid Plans）"
      ],
      "type": "模型更新",
      "source": "https://runway.com/changelog",
      "sourceName": "Runway Changelog"
    },
    {
      "competitor": "luma",
      "date": "2026-10-01",
      "title": "Luma 上线 Ad Variants：一张已过审广告自动生成多版位、多语言变体",
      "details": [
        "Luma 推出 Variants（广告变体）功能：上传一张已过审的静态广告主图，选择版位与语言，自动生成所有投放版本",
        "Logo、标题与 CTA 保持不变，布局与文案自适应各版位与市场；支持 1:1 英文、1:1 西语、9:16 英文、9:16 西语等组合矩阵一次生成",
        "五种标准版位：Story 9:16、Portrait 4:5、Square 1:1、Medium Rectangle 6:5、Widescreen 16:9；生成前可预览并逐项重新生成，完成后可下载或直出到 Luma Canvas 画布",
        "入口：Luma 内 Discover 页选择 Ad Variants，面向多市场多版位规模投放的代理与品牌团队"
      ],
      "type": "新功能",
      "source": "https://lumalabs.ai/news/introducing-luma-variants",
      "sourceName": "Luma 官方 News"
    },
    {
      "competitor": "hailuo",
      "date": "2026-10-01",
      "title": "MiniMax M Plan 正式上线：三档订阅全模态统一额度，H3 视频模型解禁",
      "details": [
        "2026-10-01 起 MiniMax 正式推出全新订阅品牌 M Plan，旧版 Token Plan 停止新售；已订阅且自动续费用户权益不变，可随时升级",
        "划分 Go / Explore / Build 三档，覆盖轻量编码到重度多智能体集群场景；订阅获得统一共享算力池：文本推理（M3.1-Flash-Preview/M3）、长视频生成（H3/Hailuo）、语音（Speech-01）、图像（Image-01）",
        "Explore 与 Build 档位将 H3 视频模型纳入订阅范围，不再按条计费单独申请企业配额",
        "国庆福利：10/1-10/14 新购或升级首月 5 折；10/1-10/7 MiniMax Code 内 M3.1-Flash-Preview 无限零扣额畅用"
      ],
      "type": "产品升级",
      "source": "https://juejin.cn/post/7691151105851605030",
      "sourceName": "MiniMax 官方公告 / 稀土掘金"
    },
    {
      "competitor": "higgsfield",
      "date": "2026-10-01",
      "title": "Higgsfield 接入 Grok Imagine Video 1.5：xAI 新视频模型，声画同轨生成",
      "details": [
        "xAI 新视频模型 Grok Imagine Video 1.5 上线 Higgsfield：运动与声音在同一次生成中输出",
        "支持图生视频、文生视频、参考生视频与视频续写模式（Video Extension 从最后一帧延续，保持角色/灯光/动作一致）",
        "最多 7 张参考图保持角色或风格一致；输出 480p/720p/1080p、1-15 秒、24fps"
      ],
      "type": "模型更新",
      "source": "https://higgsfield.ai/creator-hub/changelog",
      "sourceName": "Higgsfield Changelog"
    },
    {
      "competitor": "higgsfield",
      "date": "2026-10-01",
      "title": "Higgsfield 接入 FLUX 3 Image：多模态 FLUX 3 家族图像创建与编辑模型",
      "details": [
        "FLUX 3 Image 上线 Higgsfield，属于多模态 FLUX 3 模型家族，可用于图像创建与编辑",
        "相比早期版本在图像质量与指令跟随上进一步升级，扩充 Higgsfield 图像生成模型矩阵"
      ],
      "type": "模型更新",
      "source": "https://higgsfield.ai/creator-hub/changelog",
      "sourceName": "Higgsfield Changelog"
    },
    {
      "competitor": "higgsfield",
      "date": "2026-10-01",
      "title": "Higgsfield 推出 Genjutsu Restyle：一键将任意视频重绘为 20+ 动画风格",
      "details": [
        "发布 Genjutsu Restyle 功能：保留原始动作与运镜，一键将视频重绘为 20+ 种动画风格，也可上传自定义参考风格",
        "聚焦动作迁移与视频编辑，可通过平台使用，并同步开放 API 与 MCP 供应用集成",
        "与 AI Influencer（Genjutsu 驱动）形成完整的视频风格化产品矩阵"
      ],
      "type": "新功能",
      "source": "https://agihunt.info/en/p/1a0f475592d4749367885224926",
      "sourceName": "Higgsfield 官网 / AGI Hunt"
    },
    {
      "competitor": "hailuo",
      "date": "2026-10-01",
      "title": "MiniMax 推出 Hailuo Video Agent（Beta）：单输入一键生成成片，实时可见推理过程",
      "details": [
        "上线 Hailuo Video Agent 测试版：从单个输入（文本+图片）一键生成完整视频成片",
        "Agent 在生成过程中实时展示逐步推理决策，而非直接返回黑盒结果",
        "由 H3 与 2.3 模型驱动，标志着海螺从「生成单条片段」升级为「生产完整成片」"
      ],
      "type": "新功能",
      "source": "https://lifestyle.all80sz1063.com/story/468953/hailuo-video-agent-review-one-click-video-creation-with-visible-ai-reasoning",
      "sourceName": "MiniMax 官方发布 / Trivas Media 评测"
    },
    {
      "competitor": "runway",
      "date": "2026-10-01",
      "title": "Runway 上线 OpenAI Dots：睡前简报分镜，Runway 自动拍摄成片",
      "details": [
        "Runway 现可在 OpenAI Dots 中使用，所有计划可用（All Plans）",
        "在 Dots 中描述镜头规划后，Runway 负责生成画面，成片次日就绪"
      ],
      "type": "新功能",
      "source": "https://runway.com/changelog",
      "sourceName": "Runway Changelog"
    },
    {
      "competitor": "sora",
      "date": "2026-10-01",
      "title": "OpenAI 发布 Sora 2 模型：物理真实感大幅提升，原生音画同步",
      "details": [
        "新一代视频+音频生成模型，物理模拟显著增强：物体不再瞬移变形，如篮球弹框、跳水、体操等遵循真实物理规律",
        "支持同步对话与音效，画面与声音原生联动生成",
        "ChatGPT Pro 订阅用户可体验 Sora 2 Pro 模型"
      ],
      "type": "模型更新",
      "source": "https://openai.com/index/sora-2/",
      "sourceName": "OpenAI 官网"
    },
    {
      "competitor": "sora",
      "date": "2026-10-01",
      "title": "OpenAI 上线 Sora 社交短视频应用：Cameos 形象植入 + 信息流分享",
      "details": [
        "Sora 应用内置 Cameos 功能：上传形象素材完成身份验证后，可将自己植入任意 Sora 生成场景，支持好友授权与多人同框",
        "应用内提供类似 Instagram Reels 的信息流，可分享生成的视频",
        "iOS 平台首发，初期仅美国与加拿大上线，需邀请码注册；含家长控制等安全保护",
        "上线初期免费开放，未来或在高需求时段收费"
      ],
      "type": "新功能",
      "source": "https://openai.com/index/sora-2/",
      "sourceName": "OpenAI 官网"
    },
    {
      "competitor": "pika",
      "date": "2026-10-01",
      "title": "Pika 上线 40+ 创意 Apps：按任务细分的一站式创作工具集",
      "details": [
        "围绕具体创作任务推出 40+ 独立 Apps，覆盖视频生成、调色、视频延长、配乐、图像编辑、角色、产品图、配音等场景",
        "代表 Apps：Video Studio（30 秒多镜头成片）、Color Grade（调色）、Extend Video（延长视频）、Pika Soundtrack（配乐）、Character Studio（角色一致性）、Image Studio、Product Shot、Speech Studio（口播配音）",
        "每个 App 即开即用的自包含工具，底层聚合 Seedance 2.5 / Pika 2.5 / GPT Image 2.5 / MiniMax H3 等模型"
      ],
      "type": "新功能",
      "source": "https://pika.art/",
      "sourceName": "Pika 官网"
    },
    {
      "competitor": "pixverse",
      "date": "2026-10-01",
      "title": "PixVerse App 3.21.11 发布：AI 视频创作体验迭代",
      "details": [
        "App 更新至 3.21.11 版本，持续优化 AI 视频生成与编辑体验",
        "由 PixVerse V6 驱动，支持文生视频、图生视频、特效模板、动态控制、4K 放大与无限视频扩充等能力"
      ],
      "type": "产品升级",
      "source": "https://apkcombo.com/tw/pixverse-ai-video-generator/com.pixverseai.pixverse/",
      "sourceName": "PixVerse App 版本记录"
    },
    {
      "competitor": "higgsfield",
      "date": "2026-10-01",
      "title": "Higgsfield 上线 FLUX 3 Image 图像模型：全新多模态文生图/图生图能力",
      "details": [
        "接入 Black Forest Labs 全新多模态 FLUX 3 家族图像模型，支持文生图与图生图",
        "更精准遵循复杂提示词，多语言文字渲染更准确，图像编辑更精确",
        "支持 photo/illustration/poster/collage/editorial 等风格，分辨率 768p–4K（2K/4K 原生渲染）",
        "入口：Image → 模型选择器 → FLUX 3 Image"
      ],
      "type": "模型更新",
      "source": "https://higgsfield.ai/creator-hub/changelog",
      "sourceName": "Higgsfield 官方 Changelog"
    },
    {
      "competitor": "runway",
      "date": "2026-09-29",
      "title": "Runway 接入 ElevenLabs V4 音频模型：更具表现力的最新语音生成",
      "details": [
        "ElevenLabs V4 现已在 Runway 中支持，可使用最新、最具表现力的 ElevenLabs 模型生成音频",
        "面向付费计划用户开放（Paid Plans）"
      ],
      "type": "模型更新",
      "source": "https://runway.com/changelog",
      "sourceName": "Runway Changelog"
    },
    {
      "competitor": "higgsfield",
      "date": "2026-09-29",
      "title": "Higgsfield 上线积分重置福利：订阅用户最高可获 2,000 免费积分",
      "details": [
        "订阅用户积分将自动补足至套餐月度全额，最高 2,000 免费积分；活动截止 2026-09-30 23:59 UTC",
        "面向订阅套餐的积分/结算政策优化，降低高频创作成本"
      ],
      "type": "产品升级",
      "source": "https://higgsfield.ai/creator-hub/changelog",
      "sourceName": "Higgsfield 官方 Changelog"
    },
    {
      "competitor": "hailuo",
      "date": "2026-09-29",
      "title": "MiniMax 宣布 M Plan 即将上线：精选档位解锁含 H3 在内的全模型阵容",
      "details": [
        "M Plan 在 Token Plan 基础上扩展订阅体系：价格与文本用量额度不变，精选档位可访问 MiniMax 全模型阵容（含视频模型 H3）",
        "Token Plan 不再开放新购；已订阅且开启自动续费的用户权益不变，可随时升级至 M Plan",
        "随 MiniMax Code v3.1.0 发布，Code 界面改版，并上线 M3.1-Flash-Preview 模型"
      ],
      "type": "产品升级",
      "source": "https://platform.minimax.io/docs/token-plan/announcements",
      "sourceName": "MiniMax 平台官方公告"
    },
    {
      "competitor": "jimeng",
      "date": "2026-09-28",
      "title": "抖音创作者大会：剪映全面 AI 化，Hub 画布直接调用即梦引擎，AI Ultra 订阅打通创作全流程",
      "details": [
        "剪映新推一站式 AI 创作入口「Hub」：单画布整合想法、脚本、绘图与提示词，直接调用即梦/小云雀引擎生成图片、视频、音频素材，资产无需中转一键进入剪辑轨道",
        "即梦生图、生视频功能深度绑定剪映专业版：绑定账号后视频资产同步，无需跳转网页端即可操作",
        "手机端 AI 助手「小映」上线：生活素材一键剪成流行短片、上传商品图一键生成多平台带货视频；PC 端「剪映助手」升级：对话式粗剪、语音指令调整细节、内置剪辑技能",
        "订阅方案 AI Ultra（99 元/月，22200 积分）打包字节系 AI 视频流程，各端通用"
      ],
      "type": "产品升级",
      "source": "https://news.qq.com/rain/a/20260928A0BV5C00",
      "sourceName": "腾讯新闻·AI新榜"
    },
    {
      "competitor": "xyq",
      "date": "2026-09-28",
      "title": "小云雀AI 深度集成剪映：剪映专业版新增小云雀入口，账号绑定实现资产同步",
      "details": [
        "剪映专业版 PC 端增加小云雀与即梦集成选项：绑定账号后视频资产同步，可直接在剪映内操作小云雀，无需打开网页端",
        "订阅方案 AI Ultra（99 元/月，22200 积分）将小云雀、即梦、剪映打包销售，各端通用，降低多平台分别订阅成本"
      ],
      "type": "产品升级",
      "source": "https://news.qq.com/rain/a/20260928A0BV5C00",
      "sourceName": "腾讯新闻·AI新榜"
    },
    {
      "competitor": "kling",
      "date": "2026-09-28",
      "title": "Kling 4.0 开启内测：单次 30 秒、10 关键帧、4K/1080p 10-bit HDR，10 月正式上线",
      "details": [
        "9 月 28 日晚官方宣布全新模型 Kling 4.0 开启内测，将于 10 月正式上线；核心升级方向为「真实、可控、专业」",
        "大幅动态与复杂运镜更稳定流畅；单次原生生成最长 30 秒，长镜头与连续叙事能力进一步提升；最多支持 10 张关键帧输入",
        "支持 4K、1080p 的 10-bit HDR 高规格输出（逆光不爆、夜景不糊、霓虹不晕），新增 21:9 超宽画幅",
        "全能参考大幅升级：单次最多 15 项多模态参考（10 张图片 + 5 段视频 + 7 个主体）同任务组合；提示词上限提升至 8000 tokens",
        "音频升级：高品质双通道立体声、角色口型匹配精度提升，支持多语种及多种方言口音，支持生成多语种文字/Emoji/Logo",
        "视频多次续拍最长可延展至 2 分钟（即将上线）；创作页面升级：图片/视频/音频参考同一输入框自由组合，宫格/列表布局，配备画布 Agent",
        "轻量版 Kling 4.0 Flash 面向高频创作场景，已于 9 月 28 日率先向黑金年卡会员开放抢先体验"
      ],
      "type": "模型更新",
      "source": "https://www.cnstock.com/commonDetail/796647",
      "sourceName": "中国证券网（上证报）"
    },
    {
      "competitor": "higgsfield",
      "date": "2026-09-27",
      "title": "Higgsfield Supercomputer 上线 Claude Sonnet 5.5",
      "details": [
        "Supercomputer（Higgsfield 的 Agent 与自动化创作平台）接入 Anthropic Claude Sonnet 5.5 模型",
        "输出速度较 Sonnet 5 提升 30% 以上，agentic 编码能力更强，可支撑更长任务与更复杂工作流"
      ],
      "type": "模型更新",
      "source": "https://higgsfield.ai/creator-hub/changelog",
      "sourceName": "Higgsfield 官方 Changelog"
    },
    {
      "competitor": "kling",
      "date": "2026-09-26",
      "title": "可灵 Kling 上线团队工作区（Team Features）与桌面版 App",
      "details": [
        "全新团队工作区：无缝创意接力，个人工作区积分可一键转移至团队工作区，无需文件下载传输",
        "团队资产库三层结构（我的/共享/成员资产），创作资产与元素资产一键导入共享；角色权限管理（Owner/Admin/Collaborator，查看/编辑/删除分级）",
        "全新桌面版 App（Win/Mac）发布：一键启动、突破浏览器内存限制，团队数据与创意资产云端同步",
        "跨空间资产管理升级：积分、创作资产、元素资产从个人工作区一键迁移，助力团队复用好内容"
      ],
      "type": "产品升级",
      "source": "https://app.klingai.com/global/release-notes/v3c5osl0fp",
      "sourceName": "可灵AI 官方 Release Notes"
    },
    {
      "competitor": "kling",
      "date": "2026-09-25",
      "title": "Kling 4.0 泄露传闻：30 秒单次生成与实验性 2 分钟模式（未获官方确认）",
      "details": [
        "Discord 开发者模式泄露（Kol Tregaskes 9/24 披露）：Kling 4.0 Preview / 4.0 Flash / Image 4.0 正在准备中，快手官方未确认，属传闻",
        "泄露规格：单次生成最长 30 秒（现为 15 秒）、60 秒延长模式、实验性 120 秒长视频模式（1080p）；Omni Reference 预算提升至 15 个元素、支持最多 3 个语音参考",
        "Kling Image 4.0 传闻支持 1-9 张图像批量生成（最高 4K，或 8K）；Preview/Flash 命名暗示质量与速度双变体路线延续 3.0 代产品语言"
      ],
      "type": "模型更新",
      "source": "https://www.frontiernews.ai/news/article/kling-40-leak-hints-at-30-second-videos-and-experi-2355c08b",
      "sourceName": "FrontierNews"
    },
    {
      "competitor": "higgsfield",
      "date": "2026-09-24",
      "title": "Higgsfield 年化收入突破 10 亿美元：推出 2000 万美元 API 现金返还计划",
      "details": [
        "18 个月达成年化收入 $1B（较 2025 年 9 月增长 20 倍），订阅收入占比超 60%，全球用户超 3000 万",
        "企业采用 6 月以来增长 10 倍，服务 Fortune 500 组织",
        "API 现金返还：9 月 30 日前新客户享 100% 费用返还，覆盖 Seedance 2.5 / Kling 3.0 / MiniMax H3 等模型，总池 $20M"
      ],
      "type": "产品升级",
      "source": "https://www.bottlerocketcontent.com/higgsfield-1-billion-run-rate-cashback",
      "sourceName": "Bottle Rocket Content"
    },
    {
      "competitor": "openart",
      "date": "2026-09-24",
      "title": "OpenArt 官网上新：Dub Video 多语言配音、Seedance 2.5 逐帧编辑、GPT Image 2.5 上线",
      "details": [
        "Dub Video：一键将视频配音成 10 种语言，保留口型同步",
        "Seedance 2.5：30 秒视频原生直出 + 逐帧级编辑，细节更丰富",
        "GPT Image 2.5 智能创建与编辑上线；Flux 3 视频限免至 10 月 31 日；OpenArt Ad Awards 广告创作奖 5 万美元奖金池"
      ],
      "type": "新功能",
      "source": "https://openart.ai/",
      "sourceName": "OpenArt 官网"
    },
    {
      "competitor": "updream",
      "date": "2026-09-24",
      "title": "Updream 预演台 2.0 更新：一键生成 3D 场景建模，Seedance 2.0 Fast 限时 5 折",
      "details": [
        "预演台 2.0：无需会员一键生成 3D 场景建模，直连 Seedance 2.5 等模型渲染",
        "Seedance 2.0 Fast 限时 5 折低至 0.07 元/秒；特约导演计划上线，提交作品得积分奖励",
        "官方技能体系持续扩充：剧本策划、分镜光影设计、人物多视角生成、sd2.5 提示词优化等"
      ],
      "type": "产品升级",
      "source": "https://www.updream.cn/",
      "sourceName": "Updream 官网"
    },
    {
      "competitor": "storyboarder",
      "date": "2026-09-24",
      "title": "Storyboarder Video 2.0 上线：新增 3D Camera Angle Control 机位控制",
      "details": [
        "Video 2.0 新功能：3D 摄像机角度工具，为任意镜头找到精确机位，无需重拍",
        "完整流水线：上传剧本自动生成镜头列表、分镜、Animatic（带音频）与 Pitch Deck",
        "角色/场景/道具跨镜头一致性锁定，一次输入产出全套交付物"
      ],
      "type": "新功能",
      "source": "https://storyboarder.ai/",
      "sourceName": "Storyboarder 官网"
    },
    {
      "competitor": "elser",
      "date": "2026-09-24",
      "title": "Elser.AI 上线 Veo 3.1：原生音画同步 + 角色一致性 + 多场景合成",
      "details": [
        "Veo 3.1 登录 Elser AI：一次推理生成画面与同步音频，角色身份跨场景保持一致",
        "Seedance 2 Fast 影片生成模型：速度优化版，8+ 语言音素级口型同步",
        "支持 7 层提示词公式（机位/主体/动作/环境/光影/风格/音频），3 张参考图锁定外观"
      ],
      "type": "模型更新",
      "source": "https://www.elser.ai/",
      "sourceName": "Elser.AI 官网"
    },
    {
      "competitor": "tapnow",
      "date": "2026-09-24",
      "title": "Creative OS 更新：Astra 6 Studio 上线，按创作方向选择电影工作流",
      "details": [
        "Astra 6 Studio 上线 Creative OS App Store：按创作方向选择 Play，涵盖 3D previs（3D 预演）、motion design（动效设计）、depth filmmaking（深度电影制作）、fashion（时尚）等场景",
        "每个 Play 展示输入、输出与限制，可从示例开始或直接在 Agent 对话中调用"
      ],
      "type": "新功能",
      "source": "https://docs.tapnow.ai/en/docs/changelog",
      "sourceName": "TapNow Changelog"
    },
    {
      "competitor": "tapnow",
      "date": "2026-09-24",
      "title": "Seedance 2.5 Draft Mode 草稿模式与 Depth Filmmaking Studio 深度电影重拍上线",
      "details": [
        "Seedance 2.5 视频节点新增 Draft Mode：480P 预览动作、构图与参考效果，选择 Generate Final Video 复用草稿提示词与参考生成 1080P 成片，草稿修订与最终成片保留为独立画布节点",
        "Depth Filmmaking Studio：上传源动作视频 + 角色/场景/服装/道具参考，先生成可复用深度动作，再基于参考重拍镜头，结果作为新画布节点且源视频保留"
      ],
      "type": "新功能",
      "source": "https://docs.tapnow.ai/en/docs/changelog",
      "sourceName": "TapNow Changelog"
    },
    {
      "competitor": "sora",
      "date": "2026-09-24",
      "title": "Sora API 正式关停：OpenAI 关闭独立视频生成服务",
      "details": [
        "Sora API 于 2026 年 9 月 24 日正式停止服务，sora-2 系列等生成接口全部下线",
        "Sora 网页版与 App 已于 2026 年 4 月 26 日停服，用户需通过 sora.chatgpt.com/sunset 导出内容",
        "停服后 OpenAI 将永久删除与 Sora 使用相关的数据；已购 Sora 点数可转用于 Codex"
      ],
      "type": "产品升级",
      "source": "https://openai.com/Sora",
      "sourceName": "OpenAI 官方"
    },
    {
      "competitor": "deevid",
      "date": "2026-09-23",
      "title": "DeeVid App 2.6.3 发布：新增音乐创作功能、模板搜索与分享优化",
      "details": [
        "新增音乐创作能力，可一键生成无版权背景音乐素材",
        "新增模板搜索功能，一键套用热门创作模板",
        "分享流程与体验优化，并修复若干已知问题"
      ],
      "type": "新功能",
      "source": "https://4phone.app/deevidai-video-generator/ai.deevid.aivideogenerator",
      "sourceName": "4phone 应用商店版本记录"
    },
    {
      "competitor": "higgsfield",
      "date": "2026-09-23",
      "title": "Higgsfield for Blender 插件发布：3D 视口内直接生成可编辑场景、网格与骨骼",
      "details": [
        "面向 Blender 5.1+ 的官方插件（Win/macOS），以浮动工具栏覆盖 3D 视口，内置 Scene Builder、3D Model、Character Animation、Image、Video、Camera、Asset 七大功能区",
        "生成结果返回 Blender 原生可编辑数据：Scene Builder 搭建对象/布局/灯光，3D Model 将带材质网格放入 3D Cursor，Character Animation 返回带权重骨骼与时间线关键帧的角色",
        "支持 MCP 桥接：AI Agent 可通过文档化端点直接访问与修改打开的工程；生成在 Higgsfield 云端执行，需账户、网络与积分"
      ],
      "type": "新功能",
      "source": "https://www.streamingmeme.com/articles/higgsfield-for-blender-launches-cloud-ai-tools-for-editable-3d-assets",
      "sourceName": "Streaming Meme"
    },
    {
      "competitor": "runway",
      "date": "2026-09-23",
      "title": "DaVinci Resolve Plugin 上线：剪辑软件内直接调用 Runway",
      "details": [
        "Runway 直接内嵌 DaVinci Resolve，无需切换标签页即可在现有剪辑中使用 Runway 工具",
        "面向付费计划用户开放，生成与编辑工作流无缝衔接"
      ],
      "type": "新功能",
      "source": "https://runway.com/changelog",
      "sourceName": "Runway Changelog"
    },
    {
      "competitor": "runway",
      "date": "2026-09-23",
      "title": "Runway MCP 上线 Cursor Marketplace",
      "details": [
        "Runway MCP 现可在 Cursor 应用市场安装，将 Runway 生成能力直接接入 Cursor 工作流",
        "所有计划用户可用"
      ],
      "type": "产品升级",
      "source": "https://runway.com/changelog",
      "sourceName": "Runway Changelog"
    },
    {
      "competitor": "higgsfield",
      "date": "2026-09-23",
      "title": "Claude Opus 5.5 上线 Supercomputer",
      "details": [
        "Anthropic Opus 5.5 新版本上线 Supercomputer：agentic coding、长多步任务与知识工作（报告、分析、财务模型）更强",
        "更省 token、输出更清晰，图表/截图视觉解析更准，computer use 默认档位对标 Opus 5 高档"
      ],
      "type": "模型更新",
      "source": "https://higgsfield.ai/creator-hub/changelog",
      "sourceName": "Higgsfield Changelog"
    },
    {
      "competitor": "luma",
      "date": "2026-09-23",
      "title": "Dream Machine v3：10 秒高结构完整性片段",
      "details": [
        "Dream Machine v3 可单次生成 10 秒片段并保持完美结构完整性（此前为 5 秒）",
        "定位「摄影师的偏爱」：专注高保真物理与真实运动，成为独立电影人、游戏开发者与高端广告的首选"
      ],
      "type": "模型更新",
      "source": "https://www.aitools-directory.com/?p=3712/",
      "sourceName": "AI Tools Directory"
    },
    {
      "competitor": "pixverse",
      "date": "2026-09-22",
      "title": "PixVerse CLI 1.4.5 / 1.4.6：Canvas 布局自动整理与后端校验优化",
      "details": [
        "1.4.5：新增 canvas arrange 自动整理并保存整个 Canvas 项目的节点布局（纯 JSON 输出）；15 个项目级 Canvas 操作支持位置型 project ID 并保留 --project-id 兼容",
        "1.4.6：移除本地 music 提示词/歌词长度限制与 voice 文本长度限制，改由后端统一校验并透传错误",
        "CLI 与官网同模型同参数（V6 / C1 / Seedance 2.5 / MiniMax H3 等），面向 AI Agent 与开发者自动化工作流"
      ],
      "type": "产品升级",
      "source": "https://yarnpkg.com/en/package/pixverse",
      "sourceName": "PixVerse CLI Changelog"
    },
    {
      "competitor": "higgsfield",
      "date": "2026-09-22",
      "title": "GPT-6 Sol 与 GPT-6 Luna 上线 Supercomputer 和 MCP",
      "details": [
        "OpenAI 扩充 GPT-6 家族：GPT-6 Sol 定位复杂编码/Agent 任务/长多步场景与工具调用，GPT-6 Luna 为家族最廉价高吞吐模型",
        "GPT-6 Astra 保持旗舰地位；可通过 ChatGPT 插件或 Supercomputer 直接选用"
      ],
      "type": "模型更新",
      "source": "https://higgsfield.ai/creator-hub/changelog",
      "sourceName": "Higgsfield Changelog"
    },
    {
      "competitor": "runway",
      "date": "2026-09-22",
      "title": "Brand Kits 上线 Runway MCP",
      "details": [
        "Runway MCP 新增 Brand Kits：外部 Agent 可读取品牌套件作为生成参考，保持内容品牌一致性",
        "MCP 侧为只读访问，品牌资产不离开受控工作流"
      ],
      "type": "新功能",
      "source": "https://runway.com/en/changelog",
      "sourceName": "Runway Changelog"
    },
    {
      "competitor": "jimeng",
      "date": "2026-09-22",
      "title": "网页版新增「样片模式」：480P 比选 + 无损升清 1080P 成片",
      "details": [
        "新增独立模式区分「样片」与「成片」：样片 480P 反复比选，单条成本仅为 1080P 的 1/8",
        "选中素材后成片：画面不变、无损升清至 1080P，降低视频创作试错成本"
      ],
      "type": "新功能",
      "source": "https://www.sina.cn/media/7902366905",
      "sourceName": "即梦AI 官方微博"
    },
    {
      "competitor": "pixverse",
      "date": "2026-09-22",
      "title": "发布 R2 实时世界模型：迈向持久、可游玩的实时世界",
      "details": [
        "R2 以 Omni Causal AR 为能力引擎（单一持续训练的因果模型）+ 实时加速层压缩运行，替代多阶段训练管线，能力增长不牺牲实时速度",
        "7 月上线的 PixVerse Game Engine 已基于 R2 运行；CEO 称目标是从创作工具演进为可进入、可塑造的环境",
        "9 月在 Tech in Asia Conference 现场展示实时游戏引擎"
      ],
      "type": "模型更新",
      "source": "https://pixverse.ai/en/blog/pixverse-introduces-r2-real-time-world-model",
      "sourceName": "PixVerse 官网"
    },
    {
      "competitor": "libtv",
      "date": "2026-09-22",
      "title": "团队版量产方案升级：分镜组、拼接剪辑、智能字幕擦除、720° 全景等新能力上线",
      "details": [
        "一次性生成九宫格全套叙事分镜，编剧/导演快速敲定整体视觉脚本，可筛选镜头自由组建新分镜组",
        "一站式视频拼接合成剪辑：多片段自由拖拽裁切、画面拼接、背景音乐搭配，最长可合成导出 20 分钟长视频",
        "一键画布规整排版：自动整齐排布所有素材与流程节点",
        "工作流永久沉淀一键复用、多版本历史记录溯源、分级权限审片（外部访客只读）",
        "智能字幕擦除：全域清除与精准框选两种模式",
        "720° 全景沉浸式内容生成：适配 VR 短剧、全景创意广告、实景漫游等新兴赛道",
        "人力精简：传统十人短剧团队依托团队版协同仅需 3 人完成全流程量产"
      ],
      "type": "产品升级",
      "source": "https://e.yeyulingfeng.com/a/475057.html",
      "sourceName": "夜雨聆风"
    },
    {
      "competitor": "libtv",
      "date": "2026-09-21",
      "title": "LibTV 1.5 版本更新：五大独家功能升级创作全流程",
      "details": [
        "角色造型：可视化调整五官、发型等细节并保存角色卡复用",
        "原创编剧：辅助创作剧本，改写台词时提示对大纲、伏笔的影响",
        "导演分身：支持导入个人创作方法，自动拆分镜、批量优化提示词",
        "3D-BOX 虚拟影棚：无需建模即可搭建场景、预演运镜",
        "成片精修：提供片头设计、字幕调整及口播视频自动粗剪与 B-Roll 匹配"
      ],
      "type": "产品升级",
      "source": "https://www.aiboss88.com/en/news/news-449539179-1789999387372-2",
      "sourceName": "AiBoss"
    },
    {
      "competitor": "higgsfield",
      "date": "2026-09-20",
      "title": "Grok 4.7 上线 Supercomputer",
      "details": [
        "SpaceXAI 最强编码与知识工作模型 Grok 4.7 上线 Supercomputer",
        "比 Grok 4.6 更大、更长时任务训练：更仔细自查输出、上下文保持更长，文档与演示内容处理更佳"
      ],
      "type": "模型更新",
      "source": "https://higgsfield.ai/creator-hub/changelog",
      "sourceName": "Higgsfield Changelog"
    },
    {
      "competitor": "pika",
      "date": "2026-09-20",
      "title": "新创意平台上线：Video Studio 3 分钟多镜头、多模型聚合与全套创意工具",
      "details": [
        "Pika 发布全新 AI 创意平台：Video Studio 支持从短片段到 3 分钟多镜头作品，可在提示词中 @ 引用角色、产品、场景与风格",
        "多模型聚合：Seedance 2.5、MiniMax H3、Wan 3.0、Google Veo 3.1、GPT Image 2.5、Grok Imagine 等可一键切换",
        "配套 Color Grade 调色、Extend Video 延长、Pika Soundtrack 配乐/氛围音、Character Studio、Image Studio、Product Shot、Speech Studio 等创意应用",
        "音频侧集成 Pika Speech、Pika Music、Pika Soundtrack 及 ElevenLabs 语音模型"
      ],
      "type": "产品升级",
      "source": "https://agihunt.info/en/p/1a0b121452fed859ae3a9786245",
      "sourceName": "AGI Hunt"
    },
    {
      "competitor": "pixverse",
      "date": "2026-09-20",
      "title": "获评美国 Google Play 商店本周 App of the Week",
      "details": [
        "PixVerse 被美国 Google Play 商店评为「本周应用」（App of the Week）"
      ],
      "type": "产品升级",
      "source": "https://pixverse.ai/en",
      "sourceName": "PixVerse 官网"
    },
    {
      "competitor": "higgsfield",
      "date": "2026-09-19",
      "title": "接入 GPT-6 Astra 上线 ChatGPT 广告投放插件",
      "details": [
        "Higgsfield 推出与 OpenAI GPT-6 Astra 深度整合的 ChatGPT 插件，面向付费广告投放场景",
        "在 ChatGPT 对话框输入 @Higgsfield /marketing 即可直接运行广告投放流程：运营广告账户（投放新广告、测试创意素材、自动放量）、跨平台分析目标客户需求、基于产品卖点迭代广告 hook 文案与创意方向",
        "基于 OpenAI Apps SDK（MCP 协议）构建；Marketing Studio 上线首 30 天吸引 6.8 万名营销人员"
      ],
      "type": "新功能",
      "source": "https://www.ababnews.com/news/855ab30f-7044-4c97-911c-efee5684807f",
      "sourceName": "ABAB News"
    },
    {
      "competitor": "runway",
      "date": "2026-09-18",
      "title": "Kling 模型上线 Runway MCP",
      "details": [
        "Kling O3 4K、Kling 3.0 Standard、Kling O3 Standard、Kling 3.0 Motion Control 现已在 Runway MCP 上可用"
      ],
      "type": "产品升级",
      "source": "https://runway.com/en/changelog",
      "sourceName": "Runway Changelog"
    },
    {
      "competitor": "runway",
      "date": "2026-09-17",
      "title": "Runway MCP 接入 Grok Bot；Enhance Frame Rate 帧率增强上线",
      "details": [
        "Runway 以插件形式接入 Grok Bot，登录账号后可在聊天中直接生成图片与视频",
        "Enhance Frame Rate：任意视频（含外部导入）可转换至 25/30/48/60/120/59.94 fps，最高 4K、5 分钟，支持 Enhance 菜单、Tool Mode、Workflows 与 Agent"
      ],
      "type": "新功能",
      "source": "https://runway.com/en/changelog",
      "sourceName": "Runway Changelog"
    },
    {
      "competitor": "jimeng",
      "date": "2026-09-17",
      "title": "全新网页版上线：Agent 能力完善 + 技能广场",
      "details": [
        "9 月上线全新网页版，进一步完善 Agent 能力，新增技能广场面向不同创作场景提供工具支持",
        "8 月推出内容厂牌「即梦片场」，面向电影、剧集项目开放征集",
        "携手 Yuri 打造 AI 原生偶像首场线下音乐会，AI 影像进入 99 米级舞台"
      ],
      "type": "产品升级",
      "source": "https://www.csdn.net/article/2026-09-17/165757110",
      "sourceName": "CSDN"
    },
    {
      "competitor": "higgsfield",
      "date": "2026-09-16",
      "title": "Higgsfield API 正式发布：一个 Key 调用 50+ 前沿模型",
      "details": [
        "面向开发者的自服务 API：一个 Key 打开 50+ 前沿图像/视频/音频模型（Seedance、Kling、Wan、MiniMax、LTX、PixVerse、Soul 2 等）",
        "按次付费、无订阅与席位限制，Higgsfield 负责队列、GPU 与扩缩容"
      ],
      "type": "产品升级",
      "source": "https://higgsfield.ai/creator-hub/changelog",
      "sourceName": "Higgsfield Changelog"
    },
    {
      "competitor": "kling",
      "date": "2026-09-15",
      "title": "【虚拟试穿】3.0 版本正式上线（API）",
      "details": [
        "虚拟试穿能力全面升级：模特人脸一致性、画面质量显著提升",
        "支持平铺图、人台图、真人上身图等多种服饰图片输入；可锁定模特姿态、保留人脸与背景",
        "兼容存量调用：V1/V1.5 参数由工程侧适配，可平滑切换至 3.0 链路"
      ],
      "type": "新功能",
      "source": "https://klingai.com/document-api/updates/api",
      "sourceName": "可灵AI API 更新公告"
    },
    {
      "competitor": "pixverse",
      "date": "2026-09-15",
      "title": "CLI 1.4.4 新增 MiniMax H3 Max 视频模型",
      "details": [
        "PixVerse CLI 1.4.4（2026-09-15）新增 minimax-h3-max 视频模型，可用于 create video、create reference 与两帧过渡生成",
        "模型以速度为取向，支持 480p 等档位；开发者与智能体工作流可经 CLI/Skills 直接调用"
      ],
      "type": "模型更新",
      "source": "https://yarnpkg.com/en/package/pixverse",
      "sourceName": "PixVerse CLI Changelog"
    },
    {
      "competitor": "runway",
      "date": "2026-09-15",
      "title": "Agent in Asset Comments：Agent 接入资产评论区",
      "details": [
        "Runway Changelog 09-15 更新：Agent 现可参与资产（Asset）评论，将 Agent 工作流接入评审协作场景"
      ],
      "type": "产品升级",
      "source": "https://runway.com/en/changelog",
      "sourceName": "Runway Changelog"
    },
    {
      "competitor": "vidu",
      "date": "2026-09-15",
      "title": "Vidu S2-Avatar 与 S2-Editing：实时交互与实时编辑模型",
      "details": [
        "S2-Avatar：实时语音交互 + 复杂动作控制，参考图可用于产品交互、换装与背景替换",
        "S2-Editing：用风格/服装/角色/背景参考图实时编辑视频流",
        "把视频视为可持续交互界面：会话运行中即可响应语音、动作与新视觉参考"
      ],
      "type": "模型更新",
      "source": "http://platform.vidu.com/docs/update",
      "sourceName": "Vidu Update Notice"
    },
    {
      "competitor": "hailuo",
      "date": "2026-09-14",
      "title": "H3 开源生态更新：FastH3 / Sol-H3 / VDN / PDD / LightX2V",
      "details": [
        "FastH3（FastVideo、Nuva Lab、NVIDIA）：4 步蒸馏，支持 DGX Spark 与 Apple Silicon 本地运行",
        "Sol-H3（NVIDIA SANA 团队）：768p 视频+音频 15 秒，8×B300 上约 6.6 秒生成",
        "VDN（OpenVDN）：注意力重设计加速推理，权重与训练/推理代码开源；PDD（Alibaba PAI）8 步 LoRA 蒸馏并支持 ComfyUI",
        "LightX2V：4/8 步 Turbo LoRAs，覆盖文/图/参考条件视频+音频工作流"
      ],
      "type": "模型更新",
      "source": "https://www.vibeleaderboard.ai/intel/b240d3ef-6c01-4960-9fe2-354368bbac25",
      "sourceName": "VibeLeaderboard"
    },
    {
      "competitor": "higgsfield",
      "date": "2026-09-12",
      "title": "Motion Designer：内嵌 After Effects / Premiere Pro 的 AI 视频生成插件",
      "details": [
        "以原生插件形式集成 Adobe After Effects 与 Premiere Pro：在时间线选取片段、输入文字提示即可原地生成或替换运动画面",
        "无需导出到外部平台，支持与现有合成工作流无缝衔接，已开放候补名单申请",
        "继 Runway 插件（09-08）之后，AI 视频生成插件向标准后期工具宿主渗透加速"
      ],
      "type": "新功能",
      "source": "https://transwonder.top/",
      "sourceName": "浅译快报"
    },
    {
      "competitor": "tapnow",
      "date": "2026-09-12",
      "title": "Creative OS v2.17.0：画布节点堆叠与批量结果排列",
      "details": [
        "画布节点堆叠：选中多个图片/视频/音频/文本节点可折叠为一堆，最多容纳 50 个节点",
        "批量结果排列设置：Batch generation results 可选 Pile（堆叠）或 Spread（平铺）",
        "再次生成不再覆盖上一结果：新结果落在新节点，可并排对比多次尝试",
        "音频节点仍原地更新"
      ],
      "type": "产品升级",
      "source": "https://docs.tapnow.ai/en/docs/changelog",
      "sourceName": "TapNow Changelog"
    },
    {
      "competitor": "kling",
      "date": "2026-09-11",
      "title": "Kling AI 3.0 平台发布：AI Director 范式，原生 4K 60fps 多镜头序列生成",
      "details": [
        "原生 4K（3840×2160）60fps、16-bit HDR，无上采样，单次最长 15 秒",
        "Multi-Shot AI Director：单次生成最多 6 个连接镜头，角色与环境跨镜头一致",
        "Elements 角色锁定：最多 4 张参考图锁定视觉身份，支持 3+ 多角色同框；Motion Control AI 提供 Curve Dolly 相机路径、多主体独立轨迹、相机抖动与运动笔刷",
        "5 语言口型同步（英/中/日/韩/西，含美式/英式/印度口音），支持多语混说与最多 3 说话人",
        "统一多模态视觉语言（MVL）架构，文生视频/图生视频/首尾帧插值；V3 电影真实感与 O3 Omni（48kHz 音频引擎、35% 更快推理）双变体"
      ],
      "type": "模型更新",
      "source": "https://usatoday.com/press-release/story/43054/kling-ai-launches-kling-3-0-kuaishous-ai-director-platform-delivers-native-4k-60fps-video-with-multi-shot-storyboarding-motion-control-and-5-language-lip-sync",
      "sourceName": "USA Today 新闻稿"
    },
    {
      "competitor": "kling",
      "date": "2026-09-10",
      "title": "【视频生成-视频特效】10 款特效效果更新（API）",
      "details": [
        "更新 10 款特效效果：「3D卡通」「守护神」「蹦迪萌宠」「奔跑吧」「宠物摩托车手」「摇摆热舞」「延时摄影」「至尊王座」「滑板」「冲浪」",
        "价格变更详见特效价格列表，特效内容见特效模版中心"
      ],
      "type": "新功能",
      "source": "https://klingai.com/document-api/updates/api",
      "sourceName": "可灵AI API 更新公告"
    },
    {
      "competitor": "tapnow",
      "date": "2026-09-09",
      "title": "影视预演 App 上线 App Store；Seed audio 1.0 支持图片参考",
      "details": [
        "Film & Video Previsualization 上线：把脚本拆解为可预览的镜头、动作、节奏与转场，支持 Try in Chat / Add to Chat",
        "Seed audio 1.0 音频节点支持添加 1 张 JPG/PNG/WebP 图片参考（≤10MB）或最多 3 个参考音频剪辑"
      ],
      "type": "新功能",
      "source": "https://docs.tapnow.ai/en/docs/changelog",
      "sourceName": "TapNow Changelog"
    },
    {
      "competitor": "rhtv",
      "date": "2026-09-08",
      "title": "RHTV 长内容创作能力升级：Blender 白模预演 + 逐秒抽帧修改 + SkillHub",
      "details": [
        "RHTV 无限画布可通过 Blender 插件接入白模预演，逐秒抽帧进行精准画面修改",
        "SkillHub 汇集「5 分钟长视频导演」「科幻镜场」等专业 Skill，快速调用长内容制作能力",
        "配合 RunningHub 全球 AIGC 长片创作大赛，作为长片工作台支撑 90 分钟级影视创作"
      ],
      "type": "新功能",
      "source": "https://www.runninghub.cn/",
      "sourceName": "RunningHub 官网"
    },
    {
      "competitor": "runninghub",
      "date": "2026-09-08",
      "title": "RunningHub 启动全球 AIGC 长片创作大赛：联动华语科幻星云奖，奖励池 550 万元",
      "details": [
        "联动第十七届华语科幻星云奖、金瞳奖，设置科幻/微光/品牌三个片场，总奖励 550 万元",
        "精选 10 部科幻文学作品开放限时免费改编授权，重点关注 90 分钟及以上电影与长剧",
        "获奖作品联动产业资源提供内容孵化、制作支持、展映与发行对接全链路扶持"
      ],
      "type": "产品升级",
      "source": "https://www.runninghub.cn/",
      "sourceName": "RunningHub 官网"
    },
    {
      "competitor": "tapnow",
      "date": "2026-09-08",
      "title": "Creative OS App Store 与 Agent 任务进度追踪上线",
      "details": [
        "App Store 应用目录：Whitebox Video Previs、Image to 3D Modeling、Design Room、Casting Room、Film & Video Previsualization",
        "Agent 任务进度与历史追踪：长任务实时显示当前步骤与进度，完成后可展开任务历史复查"
      ],
      "type": "新功能",
      "source": "https://docs.tapnow.ai/en/docs/changelog",
      "sourceName": "TapNow Changelog"
    },
    {
      "competitor": "runway",
      "date": "2026-09-08",
      "title": "Runway Plugins for Adobe 上线：Premiere Pro / After Effects 面板内直接创作",
      "details": [
        "Runway 以面板形式嵌入 Adobe Premiere Pro 与 After Effects，无需离开剪辑环境即可生成图片与视频",
        "使用 Aleph 2 对时间线素材进行重风格化，结果直接放入合成或序列",
        "macOS 与 Windows 免费下载，适配现有付费套餐与积分"
      ],
      "type": "新功能",
      "source": "https://runway.com/changelog?ref=a1.gallery",
      "sourceName": "Runway Changelog"
    },
    {
      "competitor": "kling",
      "date": "2026-09-07",
      "title": "【口播带货】API 与 Agent 同步上线",
      "details": [
        "全新上线「口播带货」能力：上传人物形象与口播文案，快速生成口播视频",
        "按是否传入商品素材自动分流：仅人物+文案生成达人口播；带商品图与信息则生成人货同框、货品特写编排的口播带货",
        "同步提供 API 与 Agent 两种方式，Agent Market 在线可用；支持配置语速、画幅、清晰度、音色与背景音乐"
      ],
      "type": "新功能",
      "source": "https://klingai.com/document-api/updates/api",
      "sourceName": "可灵AI API 更新公告"
    },
    {
      "competitor": "pexo",
      "date": "2026-09-06",
      "title": "Pexo 2026 发布 AI Video Agent：静态图一键转带旁白视频 + 2D 动画引擎",
      "details": [
        "AI Video Agent：自然语言直接生成 2D 动画视频，无需骨骼绑定与关键帧技能，填补 Toon Boom 与入门工具间鸿沟",
        "图转视频：智能路由 Midjourney/Flux 生成图像后无缝衔接 Sora 2、Kling 3.0、Veo 3.1 等 10+ 视频模型",
        "自动添加旁白、配乐与音效，支持 16:9 / 9:16 / 1:1 输出，无需 API Key 与 Discord"
      ],
      "type": "新功能",
      "source": "https://pexo.ai/",
      "sourceName": "Pexo 官网"
    },
    {
      "competitor": "ltxstudio",
      "date": "2026-09-05",
      "title": "LTX Studio 发布 LTX-2.5 基础模型：4K 原生长视频 + Physical AI 开发者计划",
      "details": [
        "LTX-2.5 大幅提升文本到视频生成质量与物理一致性，上下文窗口指数级增长，支持 4K 长视频",
        "推出 LTXV 专用接口降低推理延迟，支持实时预览与交互式调整",
        "发布 Physical AI 世界模拟与仿真开发者计划；模型架构开源（HuggingFace/GitHub）"
      ],
      "type": "模型更新",
      "source": "https://ltx.studio/release-notes",
      "sourceName": "LTX Studio Release Notes"
    },
    {
      "competitor": "runway",
      "date": "2026-09-04",
      "title": "Team Plan 团队套餐上线",
      "details": [
        "面向小型共创团队的自助套餐：每席位每月 6,900 积分汇入共享池，最多 9 人在共享项目工作区协作",
        "1TB 存储，支持在生成结果上评论、共享 Agent 技能并连接 Runway Agent"
      ],
      "type": "产品升级",
      "source": "https://runway.com/changelog?ref=a1.gallery",
      "sourceName": "Runway Changelog"
    },
    {
      "competitor": "kling",
      "date": "2026-09-03",
      "title": "【字幕译制】API 与 Agent 同步上线",
      "details": [
        "全新上线「字幕译制」能力：中文短剧一键译制为带英文硬字幕成片，自动完成对白识别、翻译、字幕节奏适配与画面烧录",
        "保留原片画面与原声，一次交付英文硬字幕 MP4 与 SRT/ASS 字幕文件，可直接用于海外分发",
        "支持术语表（最多 200 项）固定人名/专有名词译法；当前专注中→英，单次支持 500MB/5 分钟以内视频"
      ],
      "type": "新功能",
      "source": "https://klingai.com/document-api/updates/api",
      "sourceName": "可灵AI API 更新公告"
    },
    {
      "competitor": "tapnow",
      "date": "2026-09-03",
      "title": "TapTV 创作者徽章体系上线",
      "details": [
        "创作者主页新增本地化身份徽章：Visual Ambassador、TapTV Signed Studio、TapNow Quality Creator、Pioneer Creator",
        "徽章同步展示在创作者身份信息中，按创作者档案差异化显示"
      ],
      "type": "新功能",
      "source": "https://docs.tapnow.ai/en/docs/changelog",
      "sourceName": "TapNow Changelog"
    },
    {
      "competitor": "deevid",
      "date": "2026-09-02",
      "title": "DeeVid App 2.6.0 更新",
      "details": [
        "更新 AI Music：单条提示词即可创作热门风格音乐",
        "视频功能提供更全面的参考能力",
        "支持一键分享到 Facebook",
        "修复已知问题"
      ],
      "type": "产品升级",
      "source": "https://4phone.app/deevidai-video-generator/ai.deevid.aivideogenerator",
      "sourceName": "4phone"
    },
    {
      "competitor": "tapnow",
      "date": "2026-09-02",
      "title": "画布媒体批量下载",
      "details": [
        "多选画布上的图片、视频或音频节点，点击 Batch download 批量下载",
        "Creative OS 打包可用源文件后下载"
      ],
      "type": "新功能",
      "source": "https://docs.tapnow.ai/en/docs/changelog",
      "sourceName": "TapNow Changelog"
    },
    {
      "competitor": "higgsfield",
      "date": "2026-09-02",
      "title": "发布全链路 AI 视频生成平台：从提示词到成片仅需一键",
      "details": [
        "全栈式一体化架构：整合提示词解析、角色一致性、物理模拟与渲染，无需切换多个工具",
        "生成速度 15 秒/4K 首帧，相比上一代工具提升 40%",
        "角色一致性 0.92 跨镜头保持度：基于向量嵌入的角色锁定技术",
        "API 延迟 <200ms，支持实时集成",
        "智能提示词工程：内置高级语义模型自动拆解复杂指令；物理引擎参数可微调物体运动轨迹与重力效果"
      ],
      "type": "产品升级",
      "source": "https://www.s5l.com/news/higgsfield-ai-video-platform-launch",
      "sourceName": "Agent Development Kit"
    },
    {
      "competitor": "higgsfield",
      "date": "2026-09-01",
      "title": "发布 Genjutsu：视频局部重拍与动作迁移工具",
      "details": [
        "Genjutsu 对现有视频重建局部内容：可替换画面中的人物、地点或物体，其余部分保持原拍摄不变，无需重新拍摄",
        "Motion Transfer：提取源视频的运动、运镜与节奏，围绕其重建新场景与新角色；Object Swap：仅替换指定元素，其余画面保持原样",
        "无需完整提示词，可结合参考图或预设使用；单次支持 4–30 秒输入视频与最多 30 张参考图，最高 1080p 输出",
        "9 月 1 日发布，9 月 3 日上架 Product Hunt"
      ],
      "type": "新功能",
      "source": "https://higgsfield.ai/blog/higgsfield-genjutsu",
      "sourceName": "Higgsfield Blog"
    },
    {
      "competitor": "libtv",
      "date": "2026-09-01",
      "title": "新增深度视频提取与口播智能剪辑",
      "details": [
        "一键深度提取：源视频转为灰度深度视频后喂给模型，动作、运镜、空间关系被保留，身份与风格干扰大幅下降",
        "口播智能剪辑：自动去除填充词、粗剪确认、自动审查、自然语言微调，全程在一个画布内完成",
        "深度参考对分层清晰、运动量大的实拍素材效果最佳"
      ],
      "type": "新功能",
      "source": "https://agihunt.info/en/p/1a05d304c42523852d55f3414e4",
      "sourceName": "AGI Hunt"
    },
    {
      "competitor": "xyq",
      "date": "2026-09-01",
      "title": "品牌升级：从生成工具到专业创作伙伴",
      "details": [
        "新定位「一起创作好故事」，升级产品能力、创作者扶持政策与内容生态",
        "自研剧本模型辅助故事构思与剧本打磨；基于 Seedream 底座的自研生图模型 AnyCook",
        "自由画布串联角色、服化道、场景等创作节点；3D 导演台支持白模调整站位、动作、运镜和机位",
        "与剪映深度打通，连接内容生成与后期剪辑环节",
        "未来 3 年投入一亿积分；创作者计划新增精品 IP 创作激励；上线分层式课程中心"
      ],
      "type": "产品升级",
      "source": "https://economy.gmw.cn/2026-09/01/content_38979737.htm",
      "sourceName": "光明网"
    },
    {
      "competitor": "runway",
      "date": "2026-08-31",
      "title": "Runway Ruby 在 Tool Mode 独立上线",
      "details": [
        "Ruby 作为独立模型进入 Tool Mode 模型选择器，配备专属 UI",
        "支持导入 Runway 外部视频，用 Ruby 进行调色处理"
      ],
      "type": "新功能",
      "source": "https://runway.com/changelog?ref=a1.gallery",
      "sourceName": "Runway Changelog"
    },
    {
      "competitor": "higgsfield",
      "date": "2026-08-28",
      "title": "模型上新：MiniMax H3 Max 与 Gemini Omni 1.1 Flash 上线",
      "details": [
        "MiniMax H3 Max：文生视频、图生视频、定向帧过渡；为速度而生，上限 768p",
        "Gemini Omni 1.1 Flash（Google 多模态模型）：支持首尾帧设定，生成帧间过渡",
        "Gemini Omni 草稿模式：360p 低成本快速测试想法，保留满意片段再放大",
        "单次生成最长 10 秒，支持 360p / 720p / 1080p / 4K"
      ],
      "type": "模型更新",
      "source": "https://higgsfield.ai/creator-hub/changelog",
      "sourceName": "Higgsfield Changelog"
    },
    {
      "competitor": "higgsfield",
      "date": "2026-08-27",
      "title": "FLUX 3 视频放大器上线；MCP 修复；Recraft V4 系列图像模型上线",
      "details": [
        "FLUX 3 Video Upscaler：任意视频提升至 1080p/2K/4K，保持运动流畅与音画同步；Precise / Creative 双模式",
        "修复 Higgsfield MCP 调用失败问题",
        "Recraft V4.1（主模型）、Recraft Styles（参考风格迁移，最多 10 个参考无需训练）、Recraft Utility（扁平光、正对构图，适合 mockup 与产品图）"
      ],
      "type": "新功能",
      "source": "https://higgsfield.ai/creator-hub/changelog",
      "sourceName": "Higgsfield Changelog"
    },
    {
      "competitor": "pika",
      "date": "2026-08-27",
      "title": "Gemini Omni Flash 1.1 接入 Pika",
      "details": [
        "Gemini Omni Flash 1.1 新增视频参考、10 秒延长、首尾帧控制",
        "提供 360p 草稿与 4K 放大，可通过 Pika API Club 访问"
      ],
      "type": "模型更新",
      "source": "https://www.ai-primer.com/creative/tools/pika",
      "sourceName": "AI Primer"
    },
    {
      "competitor": "higgsfield",
      "date": "2026-08-26",
      "title": "GLM-5.3 Flash 上线 Supercomputer；Higgsfield Apps 恢复运行",
      "details": [
        "Ox Alpha 隐身期结束，揭晓为 GLM-5.3 Flash（智谱 AI 轻量模型），按积分计费",
        "专为速度与低成本调优，适合对话、代码与快速响应场景",
        "Higgsfield Apps 恢复上线运行"
      ],
      "type": "模型更新",
      "source": "https://higgsfield.ai/creator-hub/changelog",
      "sourceName": "Higgsfield Changelog"
    },
    {
      "competitor": "higgsfield",
      "date": "2026-08-25",
      "title": "Ad Multiplier：为 Claude 打造的新技能",
      "details": [
        "一条视频广告生成多个变体：同一视频、剪辑与节奏，替换新角色、服装、地点和物体",
        "通过 Higgsfield MCP 连接器运行，单个或多个元素逐变体替换"
      ],
      "type": "新功能",
      "source": "https://higgsfield.ai/creator-hub/changelog",
      "sourceName": "Higgsfield Changelog"
    },
    {
      "competitor": "jimeng",
      "date": "2026-08-25",
      "title": "智能多帧上线：10 张关键帧生成 54 秒长镜头",
      "details": [
        "最多上传 10 张关键帧图片，AI 自动生成最长 54 秒连贯长镜头视频",
        "相邻帧间可独立设置提示词与时长参数，支持推拉、跟踪、环绕等高级运镜",
        "多帧约束 + 逻辑理解，长序列生成中保持主体一致性"
      ],
      "type": "新功能",
      "source": "https://wechild.cn/news-detail-1151.html",
      "sourceName": "文趣文化"
    },
    {
      "competitor": "tapnow",
      "date": "2026-08-24",
      "title": "接入阿里云 Wan 3.0 模型",
      "details": [
        "阿里云 Wan 3.0 正式上线当天，TapNow 作为首批企业同步公布接入并使用该模型"
      ],
      "type": "模型更新",
      "source": "https://baike.baidu.com/item/TapNow%20AI/67405776",
      "sourceName": "百度百科"
    },
    {
      "competitor": "runway",
      "date": "2026-08-24",
      "title": "Wan 3.0 模型上线 Runway",
      "details": [
        "Wan 3.0 在 Tool Mode 与 Workflows 中可用，支持多图片/视频/音频参考输入",
        "生成带音频视频，支持 480p / 720p / 1080p 分辨率"
      ],
      "type": "模型更新",
      "source": "https://runway.com/changelog?ref=a1.gallery",
      "sourceName": "Runway Changelog"
    },
    {
      "competitor": "hailuo",
      "date": "2026-08-24",
      "title": "H3 开源权重：开源阵营第一",
      "details": [
        "H3 开源权重为开源视频模型阵营第一，独立评测在视频编辑项拿下开源第一",
        "本地跑仅到 768p，真正 2K 需走云端 API"
      ],
      "type": "产品升级",
      "source": "https://rar.design/posts/minimax-h3-open-weights-video-model",
      "sourceName": "RAR設計攻略"
    },
    {
      "competitor": "xyq",
      "date": "2026-08-22",
      "title": "Seedance 2.5 正式发布：AI 视频进入「导演可控」新时代",
      "details": [
        "单段生成时长翻倍：最长 30 秒连贯叙事（旧版 15 秒），搭配延长功能单条成片最长可至 90 秒",
        "最多 50 份参考素材输入（图片、视频、纯音频），稳定锁定角色五官与穿搭",
        "商用级 4K 画质，光影融合自然，多人同框、环绕运镜流畅度显著提升",
        "与 3D 导演台深度打通：上传参考图快速搭建 3D 白模场景，内置动作库、运镜机位，AI 按预演分镜生成正片"
      ],
      "type": "模型更新",
      "source": "https://www.toutiao.com/a7676803528232288770",
      "sourceName": "今日头条"
    },
    {
      "competitor": "pika",
      "date": "2026-08-20",
      "title": "Pika Music 上线：4 输入扩散模型",
      "details": [
        "Pika Music 接受文本、歌词、人声、音乐参考四类输入，可单独或组合喂给同一扩散解码器",
        "通过 Pika API Club 提供，官方称成本效率比其他音乐模型最高提升 10 倍"
      ],
      "type": "新功能",
      "source": "https://www.ai-primer.com/creative/tools/pika",
      "sourceName": "AI Primer"
    },
    {
      "competitor": "updream",
      "date": "2026-08-19",
      "title": "Updream 上线 Previs Studio：3D 预演工作流，Blockout 取代长提示词",
      "details": [
        "将影视行业预演工作流集成进创作画布：先搭建 3D Blockout 场景，设定机位与角色运动并录制预演视频",
        "预演视频可直连 Seedance、Kling、Wan、Gemini Veo 等视频模型完成最终渲染",
        "解决 AI 视频生成中 3D 空间与镜头运动的可控性难题，减少反复试错"
      ],
      "type": "新功能",
      "source": "https://chinaainews.org/news/ai-video-creation-enters-previsualization-era-3d-blockout-beats-2000-word-prompts",
      "sourceName": "China AI News"
    },
    {
      "competitor": "runninghub",
      "date": "2026-08-15",
      "title": "RunningHub 接入 Seedance 2.5：30 秒直出 + 50 多模态参考 + 时间戳级控制",
      "details": [
        "30 秒原生视频直出并支持多次延长，人物动作与场景变化更连贯",
        "最多 50 个多模态参考输入，新增白模与运动参考能力，支持时间戳级精准控制",
        "同步适配工作流：rhTV 局部编辑（指定时间/画面区域局部重绘）、RHSTORY 镜头模式（标准分镜 15 秒 / 自适应分镜 30 秒）"
      ],
      "type": "模型更新",
      "source": "https://www.xhby.net/content/s6a79532de4b027d1d0a36b89.html",
      "sourceName": "新华报业网"
    },
    {
      "competitor": "rhtv",
      "date": "2026-08-15",
      "title": "RHTV 新增局部编辑功能：指定区域局部重绘，逐帧精准修改",
      "details": [
        "rhTV 局部编辑：支持通过指定时间区域与画面区域对视频进行局部重绘与修改",
        "在保留已有画面基础上仅对需要优化的位置精准调整，适配 Seedance 2.5 新特性"
      ],
      "type": "新功能",
      "source": "https://baike.baidu.com/item/RHTV/67763946",
      "sourceName": "百度百科 RHTV"
    },
    {
      "competitor": "shotlab",
      "date": "2026-08-13",
      "title": "Shotlab AI 视频能力全面升级：Seedance 2.5 全量上线，限时 5.6 折",
      "details": [
        "Seedance 2.5 全量上线：30 秒单段原生直出、50 个全模态素材联合输入、可迭代编辑",
        "支持更换背景、人物服装等本地化编辑，搭配 11 国语言语音能力",
        "限时 5.6 折，720P 低至 0.38 元/秒"
      ],
      "type": "模型更新",
      "source": "https://www.toutiao.com/article/7673490467229434368",
      "sourceName": "新片场"
    },
    {
      "competitor": "higgsfield",
      "date": "2026-08-13",
      "title": "Cinema Studio 4.0：新一代 AI 电影制作环境",
      "details": [
        "单次生成最长 30 秒，可承载完整场景叙事",
        "最多 50 张参考图：锁定人脸、产品形态或风格",
        "30+ 运镜预设（POV、机械臂、左摇、直升机镜头等），4 种相机类型（Modern / DV / 35mm / 8mm）",
        "Emotion Wheel 情绪轮：8+ 情绪类型直接控制角色表演",
        "Era selector 时代选择器：按年代自动匹配颗粒、调色与镜头风格",
        "前后向延长：上传视频实现无缝续接或开场；50+ 调色预设"
      ],
      "type": "产品升级",
      "source": "https://higgsfield.ai/blog/cinema-studio-4-0",
      "sourceName": "Higgsfield Blog"
    },
    {
      "competitor": "libtv",
      "date": "2026-08-09",
      "title": "全面上线 Seedance 2.5：六大独家功能重构 AI 视频工业化创作流程",
      "details": [
        "完整接入火山引擎 Seedance 2.5 满血模型：原生 30 秒单段成片、50 份多素材同步参考、高精度指令执行",
        "片段重拍：精准选中任意时间段单独生成，画质无损无缝替换，广告/短剧微调刚需",
        "智能逐帧拉片：自动拆解运镜、关键帧、色调、配乐、时间线，拆解不消耗积分",
        "Auto Link 智能引用：自动解析剧本语义，匹配角色/场景素材嵌入提示词，多人物 MV 效率翻倍",
        "720P 生成低至 0.4 元/秒，老会员同步享受 30 天折扣"
      ],
      "type": "模型更新",
      "source": "https://www.chooseai.net/news/5630",
      "sourceName": "ChooseAI"
    },
    {
      "competitor": "shotlab",
      "date": "2026-08-07",
      "title": "Shotlab 正式接入 Seedance 2.5：30 秒原生视频生成，720P 低至 0.38 元/秒",
      "details": [
        "单段最长 30 秒原生视频生成（较 2.0 的 15 秒翻倍），支持高质量延长",
        "最多 50 个全模态素材联合输入，复杂多场景创作保持角色形象稳定",
        "支持本地化编辑与局部替换，广告等高频迭代场景无需整条重制"
      ],
      "type": "模型更新",
      "source": "https://www.sohu.com/a/1061146829_121655492",
      "sourceName": "搜狐科技"
    },
    {
      "competitor": "tapnow",
      "date": "2026-08-07",
      "title": "Seedance 2.5 API 上线",
      "details": [
        "火山引擎最新发布的 Seedance 2.5 API 服务在 TapNow 平台同步上线"
      ],
      "type": "模型更新",
      "source": "https://baike.baidu.com/item/TapNow%20AI/67405776",
      "sourceName": "百度百科"
    },
    {
      "competitor": "runway",
      "date": "2026-08-06",
      "title": "Runway API 接入 Seedance 2.5",
      "details": [
        "文生视频 / 图生视频 / 视频生视频，可携带可选音频，输出 4-30 秒、480p/720p",
        "扩大参考素材预算，扩展文生与视频工作流"
      ],
      "type": "模型更新",
      "source": "https://releasebot.io/updates/runwayai/runwayml-api",
      "sourceName": "Releasebot"
    },
    {
      "competitor": "jimeng",
      "date": "2026-08-05",
      "title": "Seedance 2.5 专业创作工具上线：Maya/Blender 插件 + 智能编辑",
      "details": [
        "同步上线 Maya / Blender 插件，打通三维资产、绿幕素材与 AI 创作流程",
        "网页版新增「智能编辑」模式，适配视频局部增删改；多帧编辑突破单帧限制",
        "超长生成模式最长可生成 3 分钟视频片段",
        "携手上海电影集团、电影频道、艾菲奖等行业伙伴探索专业交付实践"
      ],
      "type": "产品升级",
      "source": "https://www.leiphone.com/category/industrynews/ME02O5J26zzAWXeo.html",
      "sourceName": "雷峰网"
    },
    {
      "competitor": "xyq",
      "date": "2026-08-04",
      "title": "首发官方版 Seedance 2.5，推动 AI 视频迈向专业创作",
      "details": [
        "3D 导演台全面升级：支持角色动作设计、K 帧控制、运镜库，镜头设计从试错变为可视化控制",
        "新增绿幕编辑、片段重拍、分段编辑与单秒级时间戳控制，局部精准编辑无需重新生成整条视频",
        "创作 Agent 正式接入画布，不会写 Prompt 也能开始创作",
        "联合欢娱合作推出 AI 短片《美人》，验证专业影视工作流"
      ],
      "type": "模型更新",
      "source": "https://news.zol.com.cn/1226/12267246.html",
      "sourceName": "中关村在线"
    },
    {
      "competitor": "hailuo",
      "date": "2026-08-03",
      "title": "MiniMax H3 开源权重发布 + ComfyUI 原生支持",
      "details": [
        "依 MiniMax H3 Community License Agreement 释出开源权重（FL2VA 与 Ref2VA）",
        "同日 ComfyUI 原生支持（PR #15224）"
      ],
      "type": "产品升级",
      "source": "https://datanorth.ai/news/minimax-releases-minimax-h3",
      "sourceName": "DataNorth AI"
    },
    {
      "competitor": "tapnow",
      "date": "2026-07-31",
      "title": "Creative OS 正式发布：AI 原生创作系统",
      "details": [
        "Brainstorm 头脑风暴：非专业用户把模糊想法转为结构化视觉提案",
        "Skill 技能封装：把成功工作流沉淀为可复用技能，实现可重复、一致的视频生产",
        "Plugins 插件：集成 Notion、Slack、Frame.io，跨部门无缝协作",
        "Style-Lock 风格锁定：上传参考资产实时微调 LoRA，解决角色漂移问题",
        "Director-Agent 架构编排多模型；与主流云厂商合作提供 Render-on-Demand 云渲染；RBAC 角色权限与版本历史"
      ],
      "type": "新功能",
      "source": "https://setupai.cc/update/tapnow-launches-860fa9d",
      "sourceName": "SetupAI"
    },
    {
      "competitor": "xyq",
      "date": "2026-07-31",
      "title": "3D 导演台升级与全模态参考扩容：直出能力大提升",
      "details": [
        "上传场景概念图一键转换可编辑 3D 空间白模基底，拖拽调整角色位置、朝向与姿态",
        "单段原生直出 30 秒，支持 2 次视频延长，最长可达 90 秒",
        "全模态参考素材扩容：最多 50 个同时输入，图片 9→30 张、视频 3→10 个",
        "新增片段重拍：生成后局部元素修改无需整段重跑"
      ],
      "type": "产品升级",
      "source": "https://new.qq.com/rain/a/20260731A0BGT700",
      "sourceName": "腾讯新闻"
    },
    {
      "competitor": "xyq",
      "date": "2026-07-31",
      "title": "上线 7000+ 角色库、独家捏脸与多语言能力",
      "details": [
        "AI 角色库：7000+ 角色可选，按年代、性别、年龄、物种、体型、发长、发色、气质等组合筛选",
        "独家捏脸：自定义五官、发型、妆容、皮肤质感、表情，角色资产含三视图与九宫格，一键发送画布",
        "上线字节自研音频模型 Seed Audio 1.0：参考音频生成的人物音色更可控",
        "支持 10+ 种全球语言：按目标语言准确书写发音，并可随语种替换匹配人物面孔",
        "Seedance 2.5 最多支持 10 条语音参考"
      ],
      "type": "新功能",
      "source": "https://new.qq.com/rain/a/20260731A086YE00",
      "sourceName": "腾讯新闻"
    },
    {
      "competitor": "jimeng",
      "date": "2026-07-31",
      "title": "即梦 Seedance 2.5 全球首发",
      "details": [
        "字节跳动发布最新视频生成模型 Seedance 2.5，即梦 AI 首发接入",
        "原生直出 30 秒视频，单次最多 50 个多模态参考素材（白模、绿幕等）",
        "精准时间戳控制，时间误差严控 1 秒以内；大幅优化画质、音质与运动质量",
        "参考素材上限提升至 50 个：30 张图 + 10 段视频 + 10 段音频"
      ],
      "type": "模型更新",
      "source": "https://www.leiphone.com/category/industrynews/ME02O5J26zzAWXeo.html",
      "sourceName": "雷峰网"
    },
    {
      "competitor": "hailuo",
      "date": "2026-07-31",
      "title": "MiniMax H3（海螺 3.0）发布：全模态视频生成模型",
      "details": [
        "统一理解文本、图像、视频、声音组成的多模态上下文，输出带「原生双声道」音视频",
        "最高 15 秒 2K（2560x1440）@24fps，画面、对白、音效同一次生成、天然同步",
        "Omni-Reference 系统：单次最多 9 图 + 3 视频 + 3 音频（12 文件）参考",
        "支持自然语言指令迭代编辑已生成片段；价格约 $0.13/秒（2K）"
      ],
      "type": "模型更新",
      "source": "https://www.toutiao.com/article/7668570809539052047",
      "sourceName": "今日头条"
    },
    {
      "competitor": "deevid",
      "date": "2026-07-29",
      "title": "Seedance 2.5 Preview：更长视频、更多参考、更强的编辑模型",
      "details": [
        "预期提升：更长 AI 视频、更多参考素材、更优编辑模型",
        "多视频参考控制：相机移动、动作节奏、视觉风格、过渡、节奏、灯光、场景流",
        "编辑能力从「从头生成」转向「编辑已有内容」：换背景、换服装、延长场景、改运镜",
        "Seedance Mini 同步发布：更快更便宜，适合草稿、广告变体测试、社媒实验等高量级迭代"
      ],
      "type": "模型更新",
      "source": "https://deevid.ai/blog/seedance-2-5-preview",
      "sourceName": "DeeVid Blog"
    },
    {
      "competitor": "deevid",
      "date": "2026-07-29",
      "title": "下一代视频平台：引入 Veo 3.1 与 Nano Banana",
      "details": [
        "平台支持 Veo 3.1、Nano Banana 等多模型并行",
        "早期采用者报告多媒体生产时间减少 40-50%",
        "计划 Q3 2026 分阶段整合北美、欧洲、亚洲云提供商"
      ],
      "type": "模型更新",
      "source": "https://aibucket.io/post/deevid-ai-launches-next-gen-video-platform",
      "sourceName": "Ai Bucket"
    },
    {
      "competitor": "deevid",
      "date": "2026-07-29",
      "title": "AI Video Agent 增强：脚本、场景、语音、音乐一体化工作流",
      "details": [
        "升级为「生产伙伴」模式：定义目标→梳理节奏点→创建场景变体→配音对齐→配乐",
        "集成 Text to Speech：逐场景生成台词，避免节奏错配；语音风格跨系列保持一致",
        "集成 AI Music generator：按情绪目标选曲，维持品牌听觉识别",
        "覆盖广告、电商、社媒系列、教育内容，减少返工、提升跨片段一致性"
      ],
      "type": "产品升级",
      "source": "https://news.theatlanticreport.com/story/526914/deevid-ai-enhances-its-ai-video-agent-one-workflow-for-script-scenes-voice-and-music.html",
      "sourceName": "The Atlantic Report"
    },
    {
      "competitor": "luma",
      "date": "2026-07-29",
      "title": "Dream Machine v3.5：物理感知最强者",
      "details": [
        "首个真正理解重力、碰撞与流体动力学的模型，角色不再漂浮、物体不穿模",
        "Character Seeds（C-Seed）跨场景角色一致性、4K 60fps 原生输出、电影级镜头控制、音频反应唇形同步"
      ],
      "type": "模型更新",
      "source": "https://aivideoadvisor.com/luma-dream-machine-v35-review-2026-the-physics-aware-ai-video-generator/",
      "sourceName": "AI Video Advisor"
    },
    {
      "competitor": "deevid",
      "date": "2026-07-21",
      "title": "DeeVid Viral Studio 上线：把爆款密码拆成可编辑模板",
      "details": [
        "粘贴视频链接或上传素材，自动拆解开头钩子、场景结构、镜头语言、视觉风格与节奏",
        "生成可定制的提示词与视觉参考，可替换人物、产品、地点、背景、服装等元素",
        "覆盖创作者、社媒运营、品牌、代理机构与数字创业者",
        "产品页：https://deevid.ai/app/viral-studio；官方明确仅用于创意分析与改编，用户须拥有上传素材权利并自行承担版权合规责任"
      ],
      "type": "新功能",
      "source": "https://www.valuespectrum.com/corporate_news/1459156-deevid-launches-viral-studio-to-help-creators-turn-trending-videos-into-new-content-faster",
      "sourceName": "ValueSpectrum"
    },
    {
      "competitor": "pika",
      "date": "2026-07-20",
      "title": "Pika 2.5 旗舰模型：深度创意特效 + 实时 Agent 视频转向",
      "details": [
        "Pika 2.5 为 Pika Labs 旗舰视频模型，驱动 Web 与 iOS 全部工具（文生视频 / 图生视频 / 创意操控套件）",
        "定位差异化：放弃 Elo 榜单竞争，主打最快、最便宜、特效丰富的社交视频（Pikaffects 等）",
        "同步押注 PikaStream 实时视频，面向 AI Agent 的实时视频生成"
      ],
      "type": "模型更新",
      "source": "https://awesomeagents.ai/models/pika-2-5",
      "sourceName": "Awesome Agents"
    },
    {
      "competitor": "libtv",
      "date": "2026-07-14",
      "title": "LibTV Agent 发布：Skill Hub 将 AI 视频从单镜头生成推向成片交付",
      "details": [
        "统一能力基线：Agent 围绕成片能力构建，可自主完成创意理解、镜头规划、视频生成和成片优化全链路",
        "Skill Hub：首批上线超 100 个 Video Skill，覆盖韦斯·安德森、王家卫、是枝裕和、新海诚、皮克斯等电影美学",
        "双视图创作：Agent 同时输出 Storyboard 与 Node Workflow，支持自然语言与节点级工作流切换",
        "Agent 驱动剪辑：支持自然语言持续修改画面、节奏、字幕、配音和包装，一键生成多语言多平台版本",
        "「Skill 超创激励计划」投入 1000 万元创作激励"
      ],
      "type": "新功能",
      "source": "https://www.chooseai.net/news/5059",
      "sourceName": "ChooseAI"
    },
    {
      "competitor": "luma",
      "date": "2026-07-05",
      "title": "Ray3.2：16 关键帧 + HDR/EXR + 20 秒 1080p",
      "details": [
        "Ray3.2 模型支持 16 关键帧、HDR/EXR 输出、20 秒 1080p 片段",
        "界面聚合 Veo 3、Kling 等多模型，一个接口多模型切换"
      ],
      "type": "模型更新",
      "source": "https://aitooltier.com/tools/luma",
      "sourceName": "AIToolTier"
    },
    {
      "competitor": "runway",
      "date": "2026-07-04",
      "title": "2026 最大更新波次：Agent 2.0 / Aleph 2.0 / Edit Studio / 原生 4K",
      "details": [
        "Runway Agent 2.0：端到端营销活动创建",
        "Aleph 2.0 视频编辑模型 + 新 Edit Studio",
        "Studio Trim 不离开平台完成成片精修；API 上线专业视频放大器",
        "生成端点全面支持原生 4K 输出，定位从视频生成器转向完整生产管线"
      ],
      "type": "产品升级",
      "source": "https://www.geniusfirms.com/news/runway-ships-its-biggest-update-wave-of-2026",
      "sourceName": "GeniusFirms"
    },
    {
      "competitor": "vidu",
      "date": "2026-07-03",
      "title": "Vidu S1 实时交互模型发布",
      "details": [
        "在 2026 全球数字经济大会发布：面向实时交互场景的新一代视频模型",
        "支持实时视频通话与语音控制视频走向，无限时长连续互动",
        "540P（960x540）@25FPS（最高 42FPS），任意初始形象 + 个性化音色创建专属交互角色"
      ],
      "type": "模型更新",
      "source": "https://tech.chinadaily.com.cn/a/202607/06/WS6a4b12eea310d709c2fbbecb.html",
      "sourceName": "中国日报网"
    },
    {
      "competitor": "libtv",
      "date": "2026-07-01",
      "title": "上线人像调节与虚拟角色功能，优化 3D 导演台",
      "details": [
        "人像调节、虚拟角色功能：赋予 AI 真人短剧角色更灵动鲜活的表现力，从观感上消除「AI 脸」的不适感",
        "同步带来全新 Storyboard 脚本工作流等多项能力升级"
      ],
      "type": "新功能",
      "source": "https://baike.baidu.com/item/%E6%BC%94%E8%AF%AD%E7%A7%91%E6%8A%80LibTV/68634817",
      "sourceName": "百度百科"
    },
    {
      "competitor": "libtv",
      "date": "2026-06-30",
      "title": "导演台功能上线：3D 画布自由调度，告别「玄学」生成",
      "details": [
        "3D 画布中自由摆放人物模型、调整镜头角度，截图作为参考图交给 AI 生成",
        "解决 AI 缺乏空间感的核心痛点"
      ],
      "type": "新功能",
      "source": "https://www.tahou.com/article/211769778362680325",
      "sourceName": "塔猴"
    },
    {
      "competitor": "kling",
      "date": "2026-06-26",
      "title": "Kling VIDEO 3.0 Omni：统一多模态视频生成",
      "details": [
        "文本、图像、音频统一进单一工作流，15 秒高清片段 + 同步对白",
        "AI Director 自动运镜剪辑；Character Identity 3.0 保障主体一致性；精准文字渲染"
      ],
      "type": "模型更新",
      "source": "https://app.klingai.com/global/blog/kling-video-3-omni-multi-shot-native-audio-guide",
      "sourceName": "可灵AI Blog"
    },
    {
      "competitor": "deevid",
      "date": "2026-06-23",
      "title": "2026 视频创作套件：AI Video Agent 将生产时间从 8 小时降至 2.5 小时/分钟",
      "details": [
        "AI Video Agent 理解创意意图，自动处理场景、节奏、音乐，相当于 AI 导演",
        "支持 6 种视频格式：explainer、product demos、social clips、training modules、documentary shorts、cinematic narratives",
        "实时风格迁移与上下文感知编辑：自动插入反应镜头、根据叙事张力调整转场速度",
        "企业协作云工作区：时间戳评论、版本控制、Agent 落实修订",
        "AI Video Doctor 运行 37 项质量检查（唇形同步、连续性、背景干扰等）"
      ],
      "type": "产品升级",
      "source": "https://resource.digen.ai/deevid-ai-video-creation-2026",
      "sourceName": "Digen AI"
    },
    {
      "competitor": "sora",
      "date": "2026-06-22",
      "title": "Sora 向所有客户开放：进入 ChatGPT 工作流",
      "details": [
        "Sora 向所有客户开放，创作者可在 ChatGPT 内直接调用视频生成",
        "与 Seedance、Grok 等形成免费/低价分层竞争，AI 视频成本持续下降"
      ],
      "type": "产品升级",
      "source": "https://aivideoadvisor.com/openai-sora-now-available-to-all-customers-what-creators-get-in-2026",
      "sourceName": "AI Video Advisor"
    },
    {
      "competitor": "kling",
      "date": "2026-06-17",
      "title": "可灵 3.0 系列升级：3.0 Turbo 发布，3.0 Omni 编辑能力升级",
      "details": [
        "可灵 3.0 Turbo 正式发布，可灵 3.0 Omni 视频编辑能力升级"
      ],
      "type": "模型更新",
      "source": "https://klingai.com/release-note",
      "sourceName": "可灵AI Release Notes"
    },
    {
      "competitor": "jimeng",
      "date": "2026-06-16",
      "title": "即梦 Seedance 2.0 mini 上线",
      "details": [
        "即梦宣布 Seedance 2.0 mini 上线，轻量化视频生成模型"
      ],
      "type": "模型更新",
      "source": "https://baike.baidu.com/item/AI%E5%88%9B%E4%BD%9C%E5%B7%A5%E5%85%B7/68054585",
      "sourceName": "百度百科"
    },
    {
      "competitor": "higgsfield",
      "date": "2026-06-13",
      "title": "新增多模型对比与基准测试：2026 AI 视频标准",
      "details": [
        "提供 Sora 2.0、Kling 2.5、Runway Gen-4 等 6 大模型并排性能对比",
        "评测维度：时间一致性、运动模糊精度、提示词遵循度、角色身份保持等",
        "用户可按商业美学或长叙事场景选择优化预设"
      ],
      "type": "新功能",
      "source": "https://reel-stack.com/news/higgsfield-higgsfield-adds-multi-model-comparison-and-benchmarking-for--2026-06-13",
      "sourceName": "ReelStack"
    },
    {
      "competitor": "pika",
      "date": "2026-06-11",
      "title": "实时文生视频 + SceneFlow 多场景叙事",
      "details": [
        "支持实时文生视频：1080p 片段 30 秒内出片",
        "新增 SceneFlow 功能，支持多场景叙事与流畅镜头衔接"
      ],
      "type": "产品升级",
      "source": "https://resource.digen.ai/pika-labs-review-2026-features",
      "sourceName": "Digen AI"
    },
    {
      "competitor": "oiioii",
      "date": "2026-06-10",
      "title": "OiiOii 2.0 升级：智能画布 + 拉片复刻 + Skill 库，接入 Seedance 2.0",
      "details": [
        "智能画布：对画布说话即可创作，自动调度角色总监、分镜总监等 7 个 Agent，无需写提示词",
        "拉片复刻：从最多 18 个专业维度拆解参考视频，支持替换原片角色与场景",
        "Skill 库覆盖自媒体创作、广告营销、游戏素材、周边设计等垂类场景；接入满血版 Seedance 2.0"
      ],
      "type": "产品升级",
      "source": "https://caijing.chinadaily.com.cn/a/202606/10/WS6a28de26a310942cc49b0f3d.html",
      "sourceName": "中国日报网财经"
    },
    {
      "competitor": "deevid",
      "date": "2026-06-02",
      "title": "视频 Agent 工作流升级：微钩子优化、角色一致性引擎等",
      "details": [
        "Micro-Hook Optimization：每 7-15 秒自动插入注意力元素（TikTok）/ 22-38 秒（YouTube）",
        "Sentence Complexity Analyzer 与 Jargon Detector 辅助脚本优化",
        "Character Consistency Engine：追踪 147 个面部特征与 82 项身体比例指标，跨镜头保持形象统一",
        "3D Asset Importer：从照片生成写实产品模型与转台动画",
        "Cinematic Flow Analysis、Smart Trim、B-Roll Matching、Continuity Guardian、Directorial Styles 预设",
        "Voiceover & Sound Design：Vocal Fingerprint 声音指纹（30 秒样本捕捉音色）、Mood-to-Music 配乐生成"
      ],
      "type": "产品升级",
      "source": "https://resource.digen.ai/deevid-ai-video-agent-workflow-tutorial-2026",
      "sourceName": "Digen AI"
    },
    {
      "competitor": "oiioii",
      "date": "2026-06-01",
      "title": "OiiOii v5.0 多 Agent 流水线正式版：Sora 2 与 Veo 3.1 渲染后端上线",
      "details": [
        "7 个 Agent 流水线（艺术总监、编剧、角色设计师、场景师、动画师、剪辑师、音效师）正式可用",
        "新增 Sora 2 与 Veo 3.1 作为渲染后端",
        "新增英文、简体中文、日文、繁体中文原生 UI"
      ],
      "type": "产品升级",
      "source": "https://www.oiioii.ai/zh-Hant/changelog",
      "sourceName": "OiiOii Changelog"
    },
    {
      "competitor": "luma",
      "date": "2026-05-29",
      "title": "Dream Machine 升级长影片叙事能力，切入专业影视市场",
      "details": [
        "强化角色一致性、镜头运动与场景连续性",
        "支持更长时间影片生成，新增电影级运镜控制与多场景切换",
        "同步强化团队协作：影视团队在线共同管理素材与生成流程"
      ],
      "type": "产品升级",
      "source": "https://news.pchome.com.tw/living/mypeople/20260529/index-78002748904453219009.html",
      "sourceName": "PChome新闻"
    },
    {
      "competitor": "pika",
      "date": "2026-05-24",
      "title": "Pika 1.5：Pikaffects 物理颠覆式特效",
      "details": [
        "Pikaffects 预设特效集：挤压、膨胀、扭曲等物理违和效果，面向 TikTok / Reels / 短视频传播",
        "上传图片或提示词即可应用特效，主打视觉冲击而非写实"
      ],
      "type": "模型更新",
      "source": "https://www.positioniseverything.net/pika-1-5-launches-with-physics-defying-ai-special-effects",
      "sourceName": "Position Is Everything"
    },
    {
      "competitor": "luma",
      "date": "2026-05-23",
      "title": "Dream Machine 扩展为完整创意平台 + 移动 App",
      "details": [
        "从独立视频生成器扩展为跨制作流程的创意工作区：风格、连续性、迭代与输出管理",
        "完整接入移动端工作流，可在手机上生成与迭代视频创意"
      ],
      "type": "产品升级",
      "source": "https://www.techbloat.com/luma-expands-dream-machine-ai-video-model-into-full-creative-platform-mobile-app.html",
      "sourceName": "TechBloat"
    },
    {
      "competitor": "sora",
      "date": "2026-05-22",
      "title": "Sora 实时 AI 视频背景编辑",
      "details": [
        "Sora Pro / Enterprise 用户可实时修改视频背景，无需暂停或重新渲染",
        "创作、活动与商业场景的交互式视频编辑新范式"
      ],
      "type": "新功能",
      "source": "https://aidailyshot.com/blog/openai-sora-real-time-ai-video-background-editing",
      "sourceName": "AI Daily Shot"
    },
    {
      "competitor": "sora",
      "date": "2026-05-20",
      "title": "可复用「角色」与视频拼接功能上线",
      "details": [
        "可复用「角色」跨多个生成场景保持连续性",
        "视频拼接工具将独立片段组合为更长的连贯序列"
      ],
      "type": "新功能",
      "source": "https://www.positioniseverything.net/openai-adds-reusable-characters-and-video-stitching-to-sora",
      "sourceName": "Position Is Everything"
    },
    {
      "competitor": "libtv",
      "date": "2026-05-18",
      "title": "LibTV 团队版正式上线",
      "details": [
        "支持根据团队规模、项目周期与生成需求，灵活采购席位数与生成资源",
        "适合已进入持续化生产阶段的 AI 视频团队；超 300 家短剧公司和影视工作室成为 B 端客户"
      ],
      "type": "产品升级",
      "source": "https://baike.baidu.com/item/%E6%BC%94%E8%AF%AD%E7%A7%91%E6%8A%80LibTV/68634817",
      "sourceName": "百度百科"
    },
    {
      "competitor": "sora",
      "date": "2026-05-18",
      "title": "宠物 AI 视频 + 社交功能 + Android 版计划",
      "details": [
        "新增创作宠物主题 AI 视频的工具，以及更多分享功能，向创意社交平台演进",
        "官方确认 Android 版计划，扩大 iOS 优先之外的受众"
      ],
      "type": "新功能",
      "source": "https://www.techbloat.com?p=1548228/",
      "sourceName": "TechBloat"
    },
    {
      "competitor": "runway",
      "date": "2026-05-13",
      "title": "Gen-4.5 原生音频生成与编辑；GWM-1 通用世界模型家族",
      "details": [
        "Gen-4.5 支持原生音频生成 + 原生音频编辑：同一生成过程输出同步音频，无需第三方工具后配",
        "GWM-1（General World Model）家族发布：面向 Worlds / Avatars / Robotics，扩展 3D 环境合成与具身 Agent 训练"
      ],
      "type": "模型更新",
      "source": "https://aitooltier.com/tools/runway",
      "sourceName": "AIToolTier"
    },
    {
      "competitor": "libtv",
      "date": "2026-05-08",
      "title": "分镜组功能上线",
      "details": [
        "多选节点一键打组合并分镜组，多图收纳进整齐宫格，画布瞬间清爽",
        "智能排序：自动从左到右、从上到下排列",
        "一键导出带序号的 4K 大图"
      ],
      "type": "新功能",
      "source": "https://libtv.gongke.net/",
      "sourceName": "LibTV 导航"
    },
    {
      "competitor": "runninghub",
      "date": "2026-05-07",
      "title": "RunningHub 发布 RHTV：原生 AI 智能体全能内容创作平台",
      "details": [
        "将 AI 智能体直接嵌入无限画布，全量接入 RunningHub 生态的海量模型与节点资源",
        "内置品牌设计、TVC 广告短片、AI 漫剧、营销宣传册等行业级专业 Skills",
        "用户仅用自然语言下达需求，智能体自动调度全域模型、工作流与专业工具"
      ],
      "type": "新功能",
      "source": "https://news.sina.com.cn/sx/2026-05-22/detail-inhytyys6175044.shtml",
      "sourceName": "新浪网"
    },
    {
      "competitor": "libtv",
      "date": "2026-04-27",
      "title": "HappyHorse 1.0 模型全网首发",
      "details": [
        "支持文生、图生、参考图生成视频，3-15 秒时长任选",
        "支持最多 9 张图像参考图，智能多镜头调度与分镜编排",
        "动作自然度、微表情刻画、对白真实感三方面显著提升"
      ],
      "type": "模型更新",
      "source": "https://libtv.gongke.net/",
      "sourceName": "LibTV 导航"
    },
    {
      "competitor": "sora",
      "date": "2026-04-26",
      "title": "OpenAI 发布 Sora 2",
      "details": [
        "最新视频生成模型：物理更精准、更真实、更可控，支持同步对白与音效",
        "可通过全新 Sora App 使用；同日旧 Sora 独立产品下线，能力融入 ChatGPT 生态",
        "Sora 2 可生成最长 25 秒视频，需 ChatGPT Plus（$20/月）或 Pro（$200/月）订阅"
      ],
      "type": "模型更新",
      "source": "https://openai.com/pt-BR/index/sora-2/",
      "sourceName": "OpenAI 官方"
    },
    {
      "competitor": "kling",
      "date": "2026-04-23",
      "title": "全球首个原生 4K 直出视频模型",
      "details": [
        "可灵AI 支持原生 4K 直出，媲美院线级质感",
        "已在历史剧《太平年》、亚马逊剧集《大卫之家》等影视制作中用于视觉特效镜头"
      ],
      "type": "模型更新",
      "source": "https://app.klingai.com/global/release-history",
      "sourceName": "可灵AI Release Notes"
    },
    {
      "competitor": "rhtv",
      "date": "2026-04-19",
      "title": "RHTV 更新：智能体输入框与应用市场接入，支持「视频反推生视频」",
      "details": [
        "新增智能体输入框与应用市场接入功能",
        "智能体核心逻辑为「视频反推生视频」：上传参考视频，系统解析分镜结构并生成新内容",
        "从视频解析、脚本生成到视频渲染的自动化流水线打通"
      ],
      "type": "产品升级",
      "source": "https://baike.baidu.com/item/RHTV/67763946",
      "sourceName": "百度百科 RHTV"
    },
    {
      "competitor": "vidu",
      "date": "2026-04-13",
      "title": "Vidu Q3 系列 reference2video 扩展",
      "details": [
        "reference2video 新增 viduq3-mix、viduq3-turbo、viduq3 模型",
        "高效生成高质量音视频内容，让视频内容更生动、立体"
      ],
      "type": "模型更新",
      "source": "http://platform.vidu.com/docs/update",
      "sourceName": "Vidu Update Notice"
    },
    {
      "competitor": "deevid",
      "date": "2026-04-10",
      "title": "Q2 2026 更新：多模型打包成为核心优势",
      "details": [
        "新增模型：Sora 2、Veo 3.1、Kling、Runway、Pika 等，支持多模型打包订阅",
        "定价：Lite $10 / Pro $25 / Premium $119，角色一致性纳入所有套餐（含 Lite）",
        "1080p 为输出上限，更高分辨率需外部放大",
        "评测建议：新用户先用前 50 积分在三个模型上跑同一提示词，选出契合风格"
      ],
      "type": "产品升级",
      "source": "https://deevidreview.com/blog/deevid-ai-q2-2026-update/",
      "sourceName": "Deevid Review"
    },
    {
      "competitor": "pixverse",
      "date": "2026-04-07",
      "title": "PixVerse C1：面向电影制作的 AI 视频模型",
      "details": [
        "PixVerse 发布 C1，一个为电影制作打造的 AI 视频模型"
      ],
      "type": "模型更新",
      "source": "https://pixverse.ai",
      "sourceName": "PixVerse 官网"
    },
    {
      "competitor": "shotlab",
      "date": "2026-04-02",
      "title": "Shotlab 上线 Seedance 2.0 / 2.0 Fast：四模态混合输入 + 连贯叙事",
      "details": [
        "支持文字、图片、音频、视频四模态混合输入，单次最多 9 图 + 3 视频 + 1 音频参考",
        "单指令多场景连贯生成，双声道立体声输出，BGM/音效/台词多轨并行",
        "Seedance 2.0 Fast 极速版：30-60 秒产出 5-10 秒成片，积分消耗更少"
      ],
      "type": "模型更新",
      "source": "https://www.toutiao.com/article/7625975964350022186",
      "sourceName": "新片场"
    },
    {
      "competitor": "pika",
      "date": "2026-04-02",
      "title": "PikaStream 1.0：AI Agent 实时视频聊天",
      "details": [
        "与 AI Agent 进行面对面实时视频对话，24 FPS、约 1.5 秒语音转视频延迟",
        "可邀请 Pika AI Self 直接加入 Google Meet 实时参会",
        "面向其他 Agent 的 Skill 已在 GitHub 开源"
      ],
      "type": "新功能",
      "source": "https://experiment.pika.art/blog/introducing-real-time-video-chat",
      "sourceName": "Pika Blog"
    },
    {
      "competitor": "oiioii",
      "date": "2026-04-01",
      "title": "OiiOii v4.5 角色一致性引擎：跨数百镜头零漂移",
      "details": [
        "角色设计师 Agent 可跨数百镜头持久化身份，实现零漂移",
        "新增「参考图生成角色」模式"
      ],
      "type": "新功能",
      "source": "https://www.oiioii.ai/zh-Hant/changelog",
      "sourceName": "OiiOii Changelog"
    },
    {
      "competitor": "pixverse",
      "date": "2026-04-01",
      "title": "R1 实时世界模型更新：共享世界与个性化虚拟形象",
      "details": [
        "R1 Real-Time World Model 新增共享世界与个性化虚拟形象"
      ],
      "type": "产品升级",
      "source": "https://pixverse.ai",
      "sourceName": "PixVerse 官网"
    },
    {
      "competitor": "pixverse",
      "date": "2026-03-31",
      "title": "从创作工具升级为制作平台：Studio 与开发者版本",
      "details": [
        "PixVerse 从 AI 视频创作工具进化为制作平台，推出 Studio 与开发者版本"
      ],
      "type": "产品升级",
      "source": "https://pixverse.ai",
      "sourceName": "PixVerse 官网"
    },
    {
      "competitor": "pixverse",
      "date": "2026-03-30",
      "title": "PixVerse V6 发布：电影级镜头控制 + 原生音频",
      "details": [
        "20+ 电影级摄影机控制（推轨、摇臂、环绕、跟拍等，参数化可调）",
        "原生音频同步：环境音、音效与对话随视频一同生成",
        "多镜头引擎：单次生成定义多场景序列；最长 15 秒 1080p（此前 8 秒 720p）",
        "CLI 支持 Claude Code、Codex、Cursor、OpenClaw 等编程智能体工作流"
      ],
      "type": "模型更新",
      "source": "https://pixverse.ai/zh/blog/pixverse-launches-v6-advancing-ai-video-generation",
      "sourceName": "PixVerse 官方博客"
    },
    {
      "competitor": "xyq",
      "date": "2026-03-19",
      "title": "短剧 Agent 上线：全球首个 Seedance 系列短剧 Agent",
      "details": [
        "上传剧本并确认基础需求后，自动完成故事蓝图构建、角色设计、分镜生成等流程",
        "搭载 Seedance 2.0 模型，最多上传 10 万字剧本直出视频成片",
        "内测阶段制作的《万兽独尊》上线 4 天抖音播放量破亿"
      ],
      "type": "新功能",
      "source": "https://baike.baidu.com/item/%E5%B0%8F%E4%BA%91%E9%9B%80/67428202",
      "sourceName": "百度百科"
    },
    {
      "competitor": "pixverse",
      "date": "2026-03-18",
      "title": "团队计划 / Mini Apps / 开发者 CLI 工具上线",
      "details": [
        "推出团队计划、Mini Apps 迷你应用、开发者 CLI 工具与企业级功能",
        "从 AI 视频生成工具全面升级为专业视频制作平台"
      ],
      "type": "产品升级",
      "source": "https://www.pixverse.blog/zh/updates",
      "sourceName": "PixVerse 产品动态"
    },
    {
      "competitor": "kling",
      "date": "2026-03-16",
      "title": "可灵 AI 团队功能上线 + 全新桌面端",
      "details": [
        "资产一键共享、权限精细管控，团队高效共创",
        "全新桌面端同步发布，灵感无缝流转"
      ],
      "type": "新功能",
      "source": "https://app.klingai.com/global/release-history",
      "sourceName": "可灵AI Release Notes"
    },
    {
      "competitor": "kling",
      "date": "2026-03-04",
      "title": "可灵视频 3.0 动作控制上线",
      "details": [
        "媲美专业动作捕捉技术，动态捕捉全面升级",
        "30 秒高难度动作一镜到底，肢体动作、表情、口型、手势全面掌控，角色面部高度一致"
      ],
      "type": "新功能",
      "source": "https://app.klingai.com/global/release-history",
      "sourceName": "可灵AI Release Notes"
    },
    {
      "competitor": "xyq",
      "date": "2026-02-28",
      "title": "v1.2.6 版本：新增「照片跟我动」并开放 Seedance 2.0",
      "details": [
        "新增「照片跟我动」功能，正式上线帮助中心",
        "集成并向用户开放体验 Seedance 2.0（因访问量大出现卡顿，官方计划推出 2.0 Fast 版缓解压力）"
      ],
      "type": "新功能",
      "source": "https://baike.baidu.com/item/%E5%B0%8F%E4%BA%91%E9%9B%80/67428202",
      "sourceName": "百度百科"
    },
    {
      "competitor": "pixverse",
      "date": "2026-02-28",
      "title": "R1 重大更新：个性化虚拟形象与共享世界",
      "details": [
        "从照片生成个性化虚拟形象",
        "无时间限制的持续共享世界、多用户实时互动"
      ],
      "type": "新功能",
      "source": "https://www.pixverse.blog/zh/updates",
      "sourceName": "PixVerse 产品动态"
    },
    {
      "competitor": "runninghub",
      "date": "2026-02-27",
      "title": "RunningHub 推出「无限画布」Beta：可视化 AI 工作流编排平台",
      "details": [
        "可视化的 AI 工作流编排平台，支持节点式画布创作",
        "后续演进为 rhTV 无限画布与原生 AI 智能体产品矩阵"
      ],
      "type": "新功能",
      "source": "https://baike.baidu.com/item/RunningHub/67615455",
      "sourceName": "百度百科 RunningHub"
    },
    {
      "competitor": "jimeng",
      "date": "2026-02-12",
      "title": "接入 Seedance 2.0 与 Seedream 5.0 Lite",
      "details": [
        "正式接入视频生成模型 Seedance 2.0 与图片生成模型 Seedream 5.0 Lite",
        "Seedance 2.0 模式支持主题参考、智能多帧、首尾帧与全能参考模式"
      ],
      "type": "模型更新",
      "source": "https://www.baike.com/wikiid/7383573569643806720",
      "sourceName": "快懂百科"
    },
    {
      "competitor": "vidu",
      "date": "2026-02-11",
      "title": "Vidu Q3-turbo / Q3-pro 模型支持扩展",
      "details": [
        "text2video 与 image2video、start-end2video 新增 viduq3-turbo 支持",
        "start-end2video 新增 viduq3-pro 支持，高效生成高质量音视频内容"
      ],
      "type": "模型更新",
      "source": "http://platform.vidu.com/docs/update",
      "sourceName": "Vidu Update Notice"
    },
    {
      "competitor": "kling",
      "date": "2026-02-05",
      "title": "可灵 3.0 系列模型全球上线：All in One, One for All",
      "details": [
        "可灵视频 3.0 / 3.0 Omni 与可灵图片 3.0 / 3.0 Omni 全球上线",
        "全模态输入输出：文本、图像、音频、视频统一工作流",
        "最长 15 秒视频、多语言方言原生音频、智能多镜头叙事、图生视频 + 主体参考",
        "图片 3.0 Omni 强化影视级叙事表达，2K/4K 超高清直出、系列组图功能"
      ],
      "type": "模型更新",
      "source": "https://ir.kuaishou.com/zh-hans/news-releases/news-release-details/keling30xiliemoxingquanmianshangxian",
      "sourceName": "快手科技新闻稿"
    },
    {
      "competitor": "vidu",
      "date": "2026-02-04",
      "title": "动作同步能力 + 一键解决方案场景",
      "details": [
        "动作同步：输入动作参考视频 + 角色图，生成角色按参考视频动作运动的视频",
        "一键通用电影：适配甜宠剧、直播剧、广告、纪录片等场景",
        "一键广告片、一键 AI MV（音频+图片合成 MV）、一键热门视频复制"
      ],
      "type": "新功能",
      "source": "http://platform.vidu.com/docs/update",
      "sourceName": "Vidu Update Notice"
    },
    {
      "competitor": "skyreels",
      "date": "2026-02-01",
      "title": "SkyReels-V4 发布：音画一体双流架构，带音频榜单全球第一",
      "details": [
        "发布时在 Artificial Analysis Text-to-Video（With Audio）与 Image to Video（With Audio）榜单均位列全球第一，超越 Kling 3.0、Veo 3.1、Sora 2",
        "双流架构支持音画同出，全模态强化学习注入逻辑推理能力",
        "新增多帧参考、网格图参考等高阶能力，全面提升一致性与稳定性；全面开放 API"
      ],
      "type": "模型更新",
      "source": "https://www.cnfin.com/announ/detail/index.html?announ=lc&dannoun=lcdetail&id=830309989140",
      "sourceName": "昆仑万维 2025 年报摘要"
    },
    {
      "competitor": "vidu",
      "date": "2026-01-30",
      "title": "Vidu Q3 发布：行业首个原生音视频长视频模型",
      "details": [
        "Q3 为行业首个长视频 AI 模型：原生音频与视频单次输出，音画同步叙事",
        "Artificial Analysis 榜单位列中国第一、全球第二"
      ],
      "type": "模型更新",
      "source": "https://www.prnewswire.com/news-releases/vidu-showcases-china-speed-in-advancing-ai-video-into-production-at-global-creativity-week-302675040.html",
      "sourceName": "PR Newswire"
    },
    {
      "competitor": "luma",
      "date": "2026-01-26",
      "title": "Ray3.14：原生 1080p，4 倍更快、3 倍更便宜",
      "details": [
        "原生 1080p 覆盖 Dream Machine 核心工作流",
        "720p 生成速度比 Ray3 快 4 倍、成本便宜 3 倍",
        "提示遵循更好、伪影更少，Modify Video 跨帧主体/物体/风格一致性提升，支持最长 18 秒"
      ],
      "type": "模型更新",
      "source": "https://lumalabs.ai/news/ray3_14",
      "sourceName": "Luma AI News"
    },
    {
      "competitor": "skyreels",
      "date": "2026-01-01",
      "title": "SkyReels-V3 正式开源：全球开源视频生成社区重要基础模型",
      "details": [
        "SkyReels-V3 于 2025 年 11 月发布，在参考图生视频、视频延长、音频驱动虚拟形象三大能力登顶行业 SOTA",
        "2026 年 1 月正式开源，成为全球开源视频生成社区重要基础模型之一"
      ],
      "type": "模型更新",
      "source": "https://www.cnfin.com/announ/detail/index.html?announ=lc&dannoun=lcdetail&id=830309989140",
      "sourceName": "昆仑万维 2025 年报摘要"
    },
    {
      "competitor": "pollo",
      "date": "2025-12-04",
      "title": "Pollo AI 完成 1400 万美元种子轮：高成资本领投，年化收入超 2000 万美元并已盈亏平衡",
      "details": [
        "高成资本领投、真格基金跟投 1400 万美元种子轮（首轮机构融资）；截至 2025 年 12 月注册用户超 2000 万、月活超 600 万、日活超 20 万",
        "聚合 Kling、Runway、Veo、Stable Diffusion 等模型，支持文生视频、图生视频、视频风格转换、角色一致性、AI 动画，最高 8K 输出与分钟级视频生成",
        "定位「AI 版剪映 / 视频版 Canva」：以模型聚合 + 创作工作流为核，2025 年 5 月已盈亏平衡；后续将推进产品化重构与全球市场拓展"
      ],
      "type": "产品升级",
      "source": "https://pandaily.com/ai-powered-cap-cut-alternative-pollo-ai-secures-nearly-14-m-in-seed-funding-hits-6-m-mau-and-turns-profitable",
      "sourceName": "Pandaily / 晚点LatePost"
    }
  ]
};
