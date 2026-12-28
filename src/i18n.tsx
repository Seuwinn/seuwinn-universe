import { useEffect, useState } from 'react'

/**
 * Visitor language toggle (EN / 中文), added 2026-12-26.
 * English copy stays the source of truth in the components; this layer
 * swaps visible text nodes for their Chinese translations and restores
 * the originals when switching back. The choice is remembered.
 */

const zh: Record<string, string> = {
  // Navigation & chrome
  About: '关于我',
  Research: '研究',
  Projects: '项目',
  Interests: '爱好',
  'Back to universe': '回到小宇宙',
  '← Back to the universe': '← 回到小宇宙',
  'Say hello:': '打个招呼：',
  Previous: '上一页',
  Next: '下一页',
  '← Previous moon': '← 上一颗小月亮',
  'Next moon →': '下一颗小月亮 →',
  'P.S. The math is still in orbit too.': 'P.S. 数学也还在轨道上。',
  'Read the CIDR-DDI story': '读 CIDR-DDI 的故事',
  'How the idea grew': '这个想法是怎么长出来的',
  'Research notes': '研究笔记',
  '1 · The Question': '1 · 问题',
  '2 · The Idea': '2 · 想法',
  '3 · My Notes': '3 · 我的笔记',

  // Home & profile
  "Hey, I'm Shiyun!": '嗨，我是诗韵！',
  'A math student with a curious mind and a soft spot for little adventures.':
    '学数学的，好奇心很重，对小小的冒险毫无抵抗力。',
  'I like figuring out why things work, turning equations into code, and occasionally breaking everything in the process.':
    '喜欢琢磨事情为什么是这样，把方程写成代码，偶尔也会把一切搞砸。',
  "Beyond math, you'll probably find me reading a book, wandering around with my camera, practicing Chinese calligraphy, or dreaming about my next trip.":
    '不学数学的时候，我大概率在读书、背着相机到处晃、练字，或者惦记下一次去哪玩。',
  'This little universe is where I collect the things I make, the questions I explore, and the moments I want to remember.':
    '这个小宇宙，装着我做的东西、想过的问题，还有舍不得忘掉的瞬间。',
  'My journey so far': '一路走来',
  'Still learning. Still exploring. Still curious.': '还在学，还在探索，还在好奇。',
  '2023–2027 · China Agricultural University': '2023–2027 · 中国农业大学',
  'Studying Mathematics and Applied Mathematics, getting lost in equations, and discovering the joy of connecting mathematics with the real world.':
    '数学与应用数学专业。在方程里迷过路，也慢慢发现，把数学和真实世界连起来是件很快乐的事。',
  '2027 onwards · Beihang University': '2027 年起 · 北京航空航天大学',
  "My next adventure awaits at the School of Artificial Intelligence, where I'll continue my journey in mathematics and explore the possibilities at the intersection of math and AI.":
    '下一站是人工智能学院。继续学数学，看看它和 AI 碰在一起会发生什么。',

  // Research
  'How models read molecules': '模型是怎么读分子的',
  'How much can a model learn about the way two drugs behave together? Here are two ways I’ve tried to answer that question.':
    '两种药放在一起会发生什么，模型能学到多少？这是我试过的两种回答。',
  'Co-first author · Sep 2025 to present · Submitted to ICASSP 2027, under review':
    '共同第一作者 · 2025 年 9 月至今 · 已投 ICASSP 2027，审稿中',
  'Benchmark 1 · standard AUROC': '基准数据集 1 · 标准 AUROC',
  'Benchmark 2 · standard AUROC': '基准数据集 2 · 标准 AUROC',
  'We built a two-branch model that uses molecular graphs, BioBERT text embeddings, and drug targets to predict drug–drug interactions. I helped connect the branches and designed a drug-target feature using Jaccard similarity.':
    '我们做了一个双分支模型：分子图、BioBERT 文本嵌入、药物靶点，一起来预测药物相互作用。我负责把两个分支接起来，还设计了一个基于 Jaccard 相似度的靶点特征。',
  'I reimplemented seven baselines, ran standard and cold-start evaluations, and led the interpretability experiments. In cold-start tests, the model outperformed the baselines we compared.':
    '我复现了七个基线，跑了标准和冷启动两套评估，可解释性实验也是我主导的。冷启动下，我们的模型比对比的基线都要好。',
  'Co-second author · Mar to May 2026 · Manuscript being finalized':
    '共同第二作者 · 2026 年 3 月至 5 月 · 论文定稿中',
  'Benchmark datasets': '基准数据集',
  'Evaluation metrics': '评估指标',
  'This project looked at drug synergy. I set up runs on ALMANAC and DrugCombDB, trained baselines in 10-epoch steps up to 100 epochs, and tracked both training time and performance.':
    '这个项目看的是药物协同。我在 ALMANAC 和 DrugCombDB 上跑实验，基线每 10 个 epoch 存一次、一直训到 100 个，训练时间和性能都记下来。',
  'I compiled 11 classification and regression metrics across COMBO_SCORE, Loewe, and Bliss to help compare the models.':
    '最后汇总了 COMBO_SCORE、Loewe、Bliss 三种评分下的 11 个分类和回归指标，方便把模型放在一起比。',

  // Projects (overview)
  'Things I’ve built': '我折腾出来的东西',
  'Small experiments in making computers do something I can actually use.':
    '一些小实验，目标是让电脑干点我真用得上的活。',
  'From scribbles to spreadsheets': '从手写清单到电子表格',
  'Photo to Excel': '图片转 Excel',
  'I built a web app that turns photos of handwritten lists into Excel files. A multimodal model reads the photo and extracts fields. The app checks the results, handles errors, and exports a workbook with area calculations and summary formulas.':
    '一个把手写清单照片变成 Excel 的网页：多模态模型读照片、抽字段，程序再校验、兜底报错，最后导出带面积计算和汇总公式的表格。',
  'A chatbot on my own machine': '在自己电脑上跑个聊天机器人',
  'Local chatbot': '本地聊天机器人',
  'I set up a local model environment, loaded a language model, and got a chat running. It was a hands-on way to see what happens between loading a model and getting the first reply.':
    '自己搭了本地环境，加载语言模型，把对话跑通了。从加载到第一句回复，中间发生了什么，这下亲手摸清楚了。',

  // Interests
  'Little moons around me': '环绕我的小月亮',
  "When I'm not chasing equations, six small worlds keep me company. Pick a moon and land on it for a while — each one holds a different version of me.":
    '不追方程的时候，有六个小世界陪着我。挑一颗小月亮降落一会儿吧，每一颗里都是一个不一样的我。',
  Photography: '摄影',
  'Memories behind the lens': '镜头留下的记忆',
  "I enjoy taking photos of beautiful views and little moments that catch my eye. For me, photography is not just about capturing what's in front of me, but also keeping a memory of that moment. Whenever I look back at my photos, familiar scenes bring back the feelings and memories of those days. It's always a lovely feeling to revisit them.":
    '我喜欢拍好看的风景，也拍那些一闪而过的小瞬间。拍照对我来说不只是记录眼前，更是把那一刻留住。以后翻到照片，当时的心情就又回来了，这种感觉特别好。',
  Calligraphy: '书法',
  'Finding focus, one stroke at a time': '一笔一画，静下来',
  "When I practise calligraphy, my mind becomes quiet. I can put aside all the little distractions and focus entirely on the brush, the characters, and each tiny movement at its tip. For a while, there's nothing else to think about — just me and the piece of paper in front of me.":
    '写字的时候心会静下来。杂念都先放一边，只盯着笔、字，还有笔尖那一点点移动。有那么一会儿什么都不用想，就我和面前这张纸。',
  Travelling: '旅行',
  'A glimpse into different ways of life': '去看看别人怎么生活',
  'What I enjoy most about travelling is experiencing the local culture and seeing how people live in different places. I love wandering through unfamiliar streets, discovering local traditions, and trying the food that belongs to each place. To me, getting to know a place is just as much about its everyday life as its famous sights.':
    '旅行最有意思的，是看不同地方的人怎么过日子。在陌生的街上乱逛，撞见当地的习惯，吃当地的东西。了解一个地方，日常和景点一样重要。',
  Reading: '阅读',
  'A little escape in everyday life': '日常里躲一会儿',
  "I enjoy reading whenever I have some free time. Sometimes, I'll head out to a café, find a comfortable seat, and spend a leisurely afternoon with a book. Other times, I'll simply curl up in bed and read after a long day of studying. No matter where I am, it's one of my favourite ways to slow down and unwind.":
    '有空就想读书。有时去咖啡馆找个舒服的位置，一本书消磨一下午；有时学累了，就窝在床上读。在哪都一样，这是我慢下来最喜欢的方式。',
  Piano: '钢琴',
  'A lifelong companion': '一生的陪伴',
  "I've been learning piano since the first grade of primary school. What started as a skill to learn has gradually become something much more personal to me. After all these years, playing the piano is no longer about learning something new or getting every note right. It's become a familiar way for me to relax, unwind, and spend some time with myself. I guess the piano has been part of my life for so long that it's hard to imagine life without it.":
    '钢琴从小学一年级学起。一开始只是个要学的技能，慢慢就变成了很私人的东西。这么多年了，弹琴不再是为了学新曲子或者一个音都不错，它就是我放松、和自己待一会儿的方式。它陪我太久了，想象不出没有它的生活。',
  Music: '音乐',
  'Somewhere beyond the everyday': '日常之外的某个角落',
  "Music gives me a little escape from the world around me. Whether it's rock, jazz, pop, or something entirely different, I enjoy exploring all kinds of music. Different songs bring out different emotions, and sometimes I find myself drawn not only to the melody, but also to the stories and feelings behind the music. There's always something new to discover in a song.":
    '音乐是个小小的出口。摇滚、爵士、流行，什么类型我都愿意听听。不同的歌是不同的心情，有时候打动我的不只是旋律，还有歌背后的故事。一首歌里，总能听出点新东西。',

  // TaxMate page
  'Less paperwork, more wandering.': '少操心小票，多出去走走。',
  'A little travel notebook for keeping tax-refund receipts together.':
    '一本旅行小手账，退税小票都收在这里。',
  'See how it works': '看看它怎么用',
  'Why I built it': '我为什么做它',
  'I was planning a trip to Korea with two friends when I realized how messy keeping track of tax refund receipts could get. So I decided to build something about it.':
    '和两个朋友计划去韩国的时候，我才意识到退税小票能有多乱。那就自己做一个吧。',
  'Meet TaxMate': '认识 TaxMate',
  'Receipt capture': '小票识别',
  'Snap a receipt and review its details. The demo shows a preset result.':
    '拍张小票，核对识别结果。演示里是预置好的数据。',
  'Shared trip organization': '多人旅行空间',
  'Keep receipts together and see which friend paid for what.':
    '小票放一起，谁付了什么一目了然。',
  'Refund status tracking': '退税进度跟踪',
  'See what’s pending, submitted, or already refunded.':
    '看看哪些待处理、已提交、已到账。',
  'Airport checklist': '机场清单',
  'Check off what you need to bring and do before flying home.':
    '飞回家之前，要带什么、要办什么，逐项打勾。',
  'Explore the live demo': '直接试试',
  'Try TaxMate with a pretend trip and sample receipts. No login needed.':
    '拿一趟假想旅行和几张示例小票玩玩，不用登录。',
  'Open the public demo': '打开演示',
  'Behind the build': '它是怎么来的',
  'I worked backward from what my friends and I would need at the airport. I used AI to help me sketch, build, test, and deploy the tool.':
    '我先想清楚朋友和我在机场到底需要什么，再倒推着做。构思、开发、测试、部署，AI 全程搭了把手。',
  'Build notes': '开发笔记',
  'I built TaxMate with React, TypeScript, and Supabase. The Vercel demo is a separate static build with preset recognition and changes stored in your browser.':
    'TaxMate 用 React、TypeScript 和 Supabase 做的。演示版是单独的静态构建，识别是预置结果，你的改动只存在自己浏览器里。',
}

type Lang = 'en' | 'zh'
const STORAGE_KEY = 'universe-lang'
const originals = new WeakMap<Text, string>()
const lastWritten = new WeakMap<Text, string>()

function translateTree(lang: Lang) {
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
    acceptNode(node) {
      const parent = (node as Text).parentElement
      if (!parent || parent.closest('.lang-toggle, script, style')) return NodeFilter.FILTER_REJECT
      return NodeFilter.FILTER_ACCEPT
    },
  })
  const nodes: Text[] = []
  while (walker.nextNode()) nodes.push(walker.currentNode as Text)
  for (const node of nodes) {
    // React may reuse a text node for new copy (e.g. tab switches);
    // if the current value is not what we last wrote, it is new source text.
    if (!originals.has(node) || (lastWritten.has(node) && node.nodeValue !== lastWritten.get(node))) {
      originals.set(node, node.nodeValue ?? '')
    }
    const original = originals.get(node) ?? ''
    if (lang === 'en') {
      if (node.nodeValue !== original) node.nodeValue = original
      lastWritten.set(node, original)
      continue
    }
    const trimmed = original.trim()
    const translated = zh[trimmed]
    if (translated) {
      const lead = original.slice(0, original.indexOf(trimmed))
      const trail = original.slice(original.indexOf(trimmed) + trimmed.length)
      node.nodeValue = lead + translated + trail
      lastWritten.set(node, node.nodeValue)
    }
  }
}

export function LanguageToggle() {
  const [lang, setLang] = useState<Lang>(() =>
    typeof localStorage !== 'undefined' && localStorage.getItem(STORAGE_KEY) === 'en' ? 'en' : 'zh',
  )

  useEffect(() => {
    document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en'
    localStorage.setItem(STORAGE_KEY, lang)
    translateTree(lang)
    const observer = new MutationObserver(() => translateTree(lang))
    observer.observe(document.body, { childList: true, subtree: true })
    return () => observer.disconnect()
  }, [lang])

  return (
    <button
      type="button"
      className="lang-toggle"
      onClick={() => setLang(lang === 'zh' ? 'en' : 'zh')}
      aria-label={lang === 'zh' ? 'Switch to English' : '切换到中文'}
      title={lang === 'zh' ? 'English' : '中文'}
    >
      {lang === 'zh' ? 'EN' : '中文'}
    </button>
  )
}
