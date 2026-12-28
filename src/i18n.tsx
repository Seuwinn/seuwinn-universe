import { useEffect, useState } from 'react'

/**
 * Visitor language toggle (EN / 中文), added 2026-12-26.
 * English copy stays the source of truth in the components; this layer
 * swaps visible text nodes for their Chinese translations and restores
 * the originals when switching back. The choice is remembered.
 */

const zh: Record<string, string> = {
  "A math student who enjoys figuring things out and is always curious to try something new.": "数学专业在读，平时喜欢琢磨问题，也总想试试没做过的事。",
  "About": "关于我",
  "Research": "研究",
  "Projects": "项目",
  "Interests": "兴趣",
  "hey, that’s me": "关于我",
  "Predicting drug–drug interactions": "药物相互作用预测",
  "things I’ve built": "我做过的项目",
  "little moons around me": "兴趣与日常",
  "Hey, I’m Shiyun!": "你好，我是诗韵。",
  "I enjoy understanding how things work and turning mathematical ideas into code. There is something especially satisfying about seeing an idea take shape and actually work.": "我喜欢弄清问题背后的原理，也喜欢把数学想法写成代码。看到一个想法经过尝试和调整，最后真的运行起来，会让我很有成就感。",
  "Outside of my studies, I enjoy reading, taking photos, practicing calligraphy, and planning my next trip.": "学习之外，我也喜欢读书、拍照和练书法，有空时还会计划下一次旅行。",
  "This is where I share the projects I have worked on, the questions I have been curious about, and the moments I want to remember.": "这里有我做过的项目、研究中思考的问题，也有一些想记录下来的日常。",
  "My academic path": "学习经历",
  "2023–2027 · China Agricultural University": "2023—2027 · 中国农业大学",
  "Studying Mathematics and Applied Mathematics, while finding ways to connect what I learn with real-world questions.": "主修数学与应用数学。在学习数学知识的同时，我也在尝试把课堂上的方法与现实问题联系起来。",
  "2027 onwards · Beihang University": "2027年起 · 北京航空航天大学",
  "In 2027, I’ll join Beihang University’s School of Artificial Intelligence to continue studying mathematics and explore its connections with AI.": "2027年，我将进入北京航空航天大学人工智能学院继续学习，进一步探索数学与人工智能的交叉方向。",
  "Still learning, still exploring, still curious.": "继续学习，继续探索，保持好奇。",
  "Say hello: seuwinn0925@gmail.com": "联系我：seuwinn0925@gmail.com",
  "Back to universe": "返回首页",
  "Predicting Drug–Drug Interactions": "药物相互作用预测",
  "Can we predict when two drugs may interact—even when their molecular structures tell only part of the story?": "两种药物是否会发生相互作用？如果只看分子结构，我们会不会错过更重要的线索？",
  "Co-first author · Sep 2025 to present · Submitted to ICASSP 2027, under review": "共同第一作者 · 2025年9月至今 · 已投稿 ICASSP 2027，目前处于审稿阶段",
  "We developed CIDR-DDI, a framework for predicting drug–drug interactions by bringing together three complementary sources of information: molecular structure, biological targets, and biomedical text. Rather than relying on one view of a drug, the model learns to connect these different kinds of evidence.": "我们设计并构建了 CIDR-DDI，用于预测药物之间是否可能发生相互作用。模型结合了三类互补信息：分子结构、药物作用靶点，以及生物医学文本。相比只从单一角度理解药物，我们希望让模型学会把这些不同线索联系起来。",
  "As a co-first author, I contributed throughout the project—from shaping the research question and developing the model to running experiments and interpreting the results. My work included designing a Jaccard-based target representation, developing the alignment and fusion pipeline, reproducing seven baseline models, evaluating standard and cold-start settings, and leading the interpretability experiments.": "作为共同第一作者，我从研究问题的讨论、模型方案的设计与实现，到实验评估和结果分析，都参与了项目的全过程。具体工作包括：基于 Jaccard 相似度设计药物靶点表示方法，参与层级对齐与特征融合模块的设计和实现，复现七种基线模型，开展常规与冷启动场景下的评估，并主导可解释性实验。",
  "Benchmark 1 · standard AUROC": "DCBD2.0 · 常规测试 AUROC",
  "79.2%": "79.2%",
  "Benchmark 2 · standard AUROC": "TWOSIDES · 常规测试 AUROC",
  "95.5%": "95.5%",
  "Read the research story": "看看这个研究是怎么展开的",
  "How the idea took shape": "从问题到模型",
  "Technical notes": "技术说明",
  "Co-second author · Mar to May 2026 · Manuscript being finalized": "共同第二作者 · 2026年3月至5月 · 论文正在定稿",
  "This project focused on drug synergy. I ran experiments on ALMANAC and DrugCombDB, training baseline models in 10-epoch increments up to 100 epochs and tracking both runtime and performance.": "这个项目关注药物协同作用。我在 ALMANAC 和 DrugCombDB 数据集上开展实验，将基线模型按 10 个 epoch 递增，逐步训练至 100 个 epoch，同时记录训练耗时和模型表现。",
  "I compiled 11 classification and regression metrics across COMBO_SCORE, Loewe, and Bliss to help compare the models.": "我整理了 11 项分类与回归指标，用来比较模型在 COMBO_SCORE、Loewe 和 Bliss 评分体系下的表现。",
  "Research → 1 · The Question → 2 · The Idea → 3 · My Notes": "研究 → 1 · 核心问题 → 2 · 方法思路 → 3 · 我的记录",
  "← Back to Research": "← 返回研究",
  "CIDR-DDI · Co-first Author": "CIDR-DDI · 共同第一作者",
  "A Tale of Two Molecules": "两个分子的故事",
  "What can a model learn beyond molecular structure alone?": "除了分子结构，模型还能从其他信息中学到什么？",
  "Start with two molecules": "从两个分子说起",
  "The Question": "研究问题",
  "Try the magnifying glass and notebook to see what other clues we can find.": "试着点开放大镜和笔记本，看看还能发现哪些线索。",
  "Look closer": "仔细看看",
  "Open the notebook": "打开笔记本",
  "Shared targets": "共同靶点",
  "Structure similarity": "结构相似度",
  "Shared biological targets": "共同作用靶点",
  "Tanimoto similarity": "Tanimoto 相似度",
  "Different shapes, shared targets.": "结构各不相同，却作用于相同的靶点。",
  "For research illustration only.": "仅作研究示意。",
  "Continue to The Idea": "继续了解研究思路",
  "The Idea": "研究思路",
  "Two ways to look": "两类信息，两种视角",
  "Try the interactive tools to see how we used different clues to build the model.": "试着操作这些小工具，看看我们如何从不同线索中寻找答案。",
  "Molecular shape": "分子结构",
  "Read the shape": "从结构中寻找线索",
  "We start with a drug’s molecular structure. The model represents atoms as nodes and chemical bonds as edges, then learns patterns in how the molecule is put together.": "我们先从药物的分子结构入手。模型会把原子和化学键组织成一张图，从中学习分子的组成方式和结构特征。",
  "Index cards": "信息卡片",
  "Drug context": "药物背景",
  "Read the context": "查看相关信息",
  "We also look at the drug’s targets and its biomedical descriptions. These sources provide information that the molecular structure alone cannot capture.": "除了分子结构，我们还会查看药物作用的靶点，以及研究者对它的生物医学描述。这些信息能补充分子结构本身无法呈现的内容。",
  "Light Table": "线索对照台",
  "Matching clues": "信息匹配",
  "Align the clues": "对齐不同线索",
  "A drug’s structure, targets, and description each provide a different kind of information. We first let the model learn from each source separately, then bring together the representations that belong to the same drug.": "分子结构、作用靶点和文字描述分别提供不同的信息。我们先让模型分别学习这些线索，再把属于同一种药物的信息对应起来。",
  "Combining clues": "融合信息",
  "Bring it all together": "汇总线索",
  "During training, the model learns how much weight to give each source of information and combines them into a representation of the drug. It then uses the representations of two drugs to predict how they may interact.": "模型会在训练中学习不同信息各自的重要程度，再将它们整合成药物的表示，并据此预测两种药物之间可能发生的相互作用。",
  "My lab notes": "我的研究记录",
  "Explore the technical details": "查看技术细节",
  "Continue to My Role": "继续了解我的工作",
  "Inside the CIDR-DDI model": "CIDR-DDI 的模型结构",
  "A closer look at the technical design of CIDR-DDI.": "看看 CIDR-DDI 背后的技术设计。",
  "System 1": "系统 1",
  "System 2": "系统 2",
  "Alignment": "对齐",
  "Workspace": "工作空间",
  "Hierarchical Cognitive Alignment": "层级认知对齐",
  "Global Cognitive Workspace": "全局认知工作空间",
  "Parallel inputs": "并行输入",
  "From drug representations to interaction predictions": "从药物表示到相互作用预测",
  "System 1 learns a molecular graph in which atoms are nodes and bonds are edges. After alignment and adaptive fusion, a different graph is built from training-set interaction edges. Its nodes represent drugs.": "系统 1 学习分子图，其中原子是节点、化学键是边。完成对齐与自适应融合后，模型会根据训练集中的药物相互作用边构建另一张图，这张图中的节点代表药物。",
  "A multi-head graph attention network (GAT) encodes the drug nodes. An MLP then takes the representations of two drugs and predicts their interaction. During training, backpropagation updates the model parameters.": "多头图注意力网络（GAT）对药物节点进行编码。随后，MLP 接收两种药物的表示，预测它们之间的相互作用。训练过程中，模型通过反向传播更新参数。",
  "The model learns the weights during training.": "这些权重由模型在训练过程中自动学习。",
  "The three weights sum to one": "三个权重之和为 1",
  "Figure 1. Overview of the CIDR-DDI architecture.": "图 1：CIDR-DDI 模型框架概览。",
  "View full model architecture": "展开完整模型结构",
  "Hide full model architecture": "收起完整模型结构",
  "Enlarge diagram": "放大图示",
  "Zoom in": "放大",
  "Zoom out": "缩小",
  "Close": "关闭",
  "Light Table · Pretraining": "线索对照台 · 预训练",
  "Learn each kind of evidence": "分别学习不同类型的信息",
  "The two systems run in parallel, with each encoder learning from its own type of input.": "两个系统并行启动，各自的编码器分别从对应类型的信息中学习特征。",
  "System 1 · Structure": "系统 1 · 分子结构",
  "System 2 · Context": "系统 2 · 药物背景",
  "Change the view of a molecule": "切换分子视图",
  "Original graph": "原始分子图",
  "Augmented view": "增强视图",
  "Mask an atom": "遮蔽一个原子",
  "The atom remains in the graph, but its input features are hidden.": "原子仍保留在图中，只隐藏它的输入特征。",
  "Drop a bond": "移除一条化学键",
  "One edge is removed from this training view, while its two atoms remain.": "在当前训练视图中删除一条边，但保留与之相连的原子。",
  "Remove a subgraph": "移除一个子图",
  "A small group of atoms and their attached edges is removed from this view.": "从当前视图中删除一小组原子及其相连的边。",
  "A graph attention network learns features that remain consistent across views and reconstructs the atom features.": "图注意力网络会学习不同视图中保持一致的特征，并重建原子特征。",
  "Two sources, two encoders": "两类信息，两套编码器",
  "Drug target sets": "药物靶点集合",
  "The target encoder learns drug representations whose cosine similarity reflects the Jaccard similarity between their target sets.": "靶点编码器学习药物的靶点表示，使不同药物表示之间的余弦相似度能够反映其靶点集合的 Jaccard 相似度。",
  "Drug descriptions": "药物描述",
  "BioBERT encodes the biomedical descriptions after drug and target names have been replaced with placeholders.": "先将文本中的药物名称和靶点名称替换为占位符，再由 BioBERT 对生物医学描述进行编码。",
  "Conceptual illustration. The graph is a teaching example.": "概念示意图，图中的网络仅用于辅助说明。",
  "Align across systems": "跨系统对齐",
  "Refine within each system": "系统内部优化",
  "Cross-modal alignment": "跨模态对齐",
  "Contrastive learning pairs a drug’s structural representation separately with its target representation and its text representation.": "通过对比学习，分别将同一种药物的分子结构表示与它的靶点表示、文本表示配对。",
  "Intra-system refinement": "系统内优化",
  "Each system first develops its own representations before the two systems are aligned.": "在两个系统进行对齐之前，各自先学习并提炼本系统中的信息。",
  "Compare two kinds of evidence at a time": "每次比较两类信息",
  "Match evidence within System 2": "在系统 2 内匹配信息",
  "Compare drug identities": "判断是否为同一种药物",
  "Drug A forms two positive pairs, one for each cross-system comparison.": "药物 A 在两种跨系统比较中，分别形成一组正样本对。",
  "Within System 2, Drug A’s target and text representations form a positive pair.": "在系统 2 中，药物 A 的靶点表示和文本表示构成一组正样本对。",
  "These representations belong to different drugs, so they form non-matching pairs.": "这些表示对应不同的药物，因此每组都是不匹配的样本对。",
  "Same drug": "同一种药物",
  "Different drugs": "不同药物",
  "Conceptual illustration of training pairs. The letters represent different example drugs.": "训练样本对示意图。字母代表不同的示例药物。",
  "Keep refining the graph encoder": "继续优化图编码器",
  "System 1 continues refining the structural encoder after pretraining.": "系统 1 在预训练的基础上，继续优化分子结构编码器。",
  "My Research Notes": "我的研究笔记",
  "My role in the project": "我在项目中做了什么",
  "Finding a signal in shared drug targets": "从靶点关系中寻找线索",
  "I designed a way for the model to learn from overlapping drug targets using Jaccard similarity.": "我设计了基于 Jaccard 相似度的药物靶点特征，让模型能够利用不同药物之间共享的靶点信息。",
  "From idea to implementation": "从想法到模型实现",
  "I worked across the full project, from model design and implementation to integrating the two branches in a shared workspace. I also independently reproduced seven baseline models.": "我参与了项目的整个研发过程，从模型设计、代码实现到双分支与共享工作空间的整合；此外，我还独立复现了 7 个基线模型。",
  "Putting it to the test": "模型评估",
  "I evaluated the model on standard and cold-start splits and led the interpretability experiments.": "我在常规测试和冷启动划分下评估模型，并主导了可解释性实验。",
  "What We Found": "实验结果",
  "On DCBD2.0, AUROC decreased as a drug pair included more drugs unseen during training. It also varied most across folds when both drugs were unseen.": "在 DCBD2.0 数据集上，药物对中未在训练集中出现的药物越多，AUROC 越低；当两种药物都未在训练集中出现时，不同数据划分之间的结果波动也最大。",
  "A question I would like to explore further": "还有一个想继续研究的问题",
  "How can we make more reliable predictions when neither drug has appeared in the training data?": "如果模型从未见过这对药物，怎样才能让它给出更可靠的预测？",
  "Drug A targets A, B, C. Drug B targets B, C, D. B and C are shared.": "药物 A 的靶点包括 A、B、C；药物 B 的靶点包括 B、C、D。B 和 C 是两者共有的靶点。",
  "2 shared ÷ 4 distinct = 0.50": "共有 2 个靶点 ÷ 合并后共 4 个不同靶点 = 0.50",
  "A simplified example. This value measures target overlap, not the probability of a drug–drug interaction.": "这是一个简化示例。该数值表示两组靶点的重合程度，并不代表药物相互作用发生的概率。",
  "DCBD2.0 · Test AUROC": "DCBD2.0 · 测试集 AUROC",
  "A project I built": "我做的一个项目",
  "A practical side project that turns an everyday hassle into a tool I can use.": "把生活里遇到的小麻烦，做成一个真正用得上的工具。",
  "Photo to Excel": "照片转 Excel",
  "From scribbles to spreadsheets": "把手写清单整理成表格",
  "I built a web app that turns photos of handwritten lists into Excel files. A multimodal model reads the photo and extracts fields. The app checks the results, handles errors, and exports a workbook with area calculations and summary formulas.": "我做了一个网页工具，可以把手写清单的照片转换成 Excel 文件。多模态模型负责识别图片并提取字段，应用会对识别结果进行校验、处理异常，最后导出包含面积计算和汇总公式的工作簿。",
  "Local chatbot": "本地聊天机器人",
  "A chatbot on my own machine": "在自己的电脑上运行对话模型",
  "I set up a local model environment, loaded a language model, and got a chat running. It was a hands-on way to see what happens between loading a model and getting the first reply.": "我搭建了本地模型运行环境，加载语言模型并运行了一个聊天程序。通过这次实践，我亲自走了一遍从加载模型到生成第一条回复的过程。",
  "← Back to the universe": "← 返回首页",
  "Less time sorting receipts, more time exploring.": "少花时间整理票据，多留点时间旅行。",
  "A simple way to keep all your travel tax-refund receipts in one place.": "一个集中整理旅行退税票据的小工具。",
  "See how it works ↓": "看看 TaxMate 怎么用 ↓",
  "Why I built it": "为什么做 TaxMate",
  "While planning a trip to Korea with two friends, I realized how easily tax-refund receipts could get scattered and hard to track. So I built a tool to keep them organized and make each refund easier to follow.": "和两位朋友计划去韩国旅行时，我发现退税票据很容易越攒越多，之后想查哪张票据办到哪一步也不方便。于是，我决定做一个工具，把票据和退税进度放在一起管理。",
  "Meet TaxMate": "TaxMate 是什么",
  "Receipt capture": "票据录入",
  "Add a receipt and review the extracted details. The demo uses preset recognition results.": "拍下票据后核对识别出的信息。当前演示使用预设的识别结果。",
  "Shared trip organization": "多人行程管理",
  "Keep everyone’s receipts together and see who paid for each purchase.": "集中整理同行人的票据，也能查看每笔消费由谁支付。",
  "Refund tracking": "退税进度",
  "Check which receipts are pending, submitted, or already refunded.": "查看票据处于待处理、已提交还是已完成退税的状态。",
  "Airport checklist": "机场清单",
  "Keep track of what to bring and what to do before heading home.": "回国前逐项核对需要携带的材料和需要办理的事项。",
  "Try the live demo": "体验在线演示",
  "Explore TaxMate with a sample trip and sample receipts. No account needed.": "你可以用模拟行程和示例票据体验 TaxMate，无需注册或登录。",
  "Open the demo ↗": "打开演示版 ↗",
  "Open the demo": "打开演示版",
  "Microscope": "显微镜",
  "Mixer": "混合器",
  "Behind the build": "开发过程",
  "I started by thinking through what my friends and I would need at the airport, then used AI tools to help design, build, test, and deploy the app.": "我先梳理了自己和朋友在机场办理退税时可能用到的功能，再借助 AI 工具完成这个产品的构思、开发、测试和部署。",
  "The full version of TaxMate is built with React, TypeScript, and Supabase. The Vercel demo is a separate static version: receipt recognition uses preset results, and changes are stored in your browser.": "TaxMate 正式版使用 React、TypeScript 和 Supabase 构建。Vercel 演示版是独立的静态版本，票据识别采用预设结果，操作数据保存在当前浏览器中。",
  "Six little worlds I enjoy": "我的兴趣星球",
  "Outside of my studies, I make room for six things I enjoy: photography, calligraphy, travel, reading, piano, and music. Pick a planet to explore.": "除了学习，我还喜欢摄影、书法、旅行、阅读、弹钢琴和听音乐。选一颗兴趣星球，看看这些兴趣背后的故事。",
  "Photography": "摄影",
  "Moments worth remembering": "留住沿途的风景和日常",
  "I like photographing beautiful views as well as small details that catch my eye. A photo keeps more than the scene itself; it can bring back the mood and memories of that time. When I look through old photos, I often find myself remembering the days around them, too.": "我喜欢拍风景，也会记录途中那些让我忍不住停下脚步的瞬间。对我来说，照片不只是把画面留下来，也能帮我记住当时的心情。过段时间再翻看，常常连那天发生的小事也会一起想起来。",
  "Calligraphy": "书法",
  "Finding focus, one stroke at a time": "一笔一画，慢慢静下来",
  "Practicing calligraphy helps me slow down. I put aside the day’s distractions and focus on the brush, the characters, and the movement of each stroke. For a while, my attention is right there on the page.": "练书法的时候，我会把杂念暂时放到一边，只专心看着笔尖和纸上的每一笔。等写完一页，心也跟着安静下来。",
  "Travel": "旅行",
  "Getting to know a place through everyday life": "去看看当地人的生活",
  "What I enjoy most about travelling is getting a feel for everyday life in a new place. I like wandering through unfamiliar streets, trying local food, and noticing the customs and routines that make each place different. Famous sights are part of the trip, but the ordinary corners often stay with me just as much.": "旅行时，我最喜欢看看当地人平常怎样生活。我会在陌生的街道上走走，尝尝当地食物，也留意不同地方的风俗和日常。除了有名的景点，我也喜欢在街巷里随意走走，看看一座城市日常的样子。",
  "Reading": "阅读",
  "A quiet moment to myself": "给自己留一段安静的时间",
  "I read whenever I can find a little time. Sometimes I take a book to a café and spend an afternoon there; other times, I read a few pages in bed after a long day. It’s one of the ways I slow down and take a break.": "有空时，我喜欢找本书读一会儿。有时带着书去咖啡馆，找个舒服的位置坐一个下午；有时忙完一天，就在床上读几页。阅读让我从忙碌中暂时抽离，慢下来歇一歇。",
  "Piano": "钢琴",
  "A familiar part of my life": "从小陪伴到现在",
  "I started learning piano in first grade. Over the years, it has become more than a skill to practice; it’s one of the ways I unwind. I don’t always sit down to master a new piece or get every note right. Sometimes I just play for a while and enjoy having that time to myself.": "我从小学一年级开始学钢琴。学了这么多年，它早已不只是一项需要练习的技能，也成了我放松自己的方式。我不一定每次弹琴都为了练会一首新曲子，或把每个音符都弹准确；有时只是想坐下来弹一会儿，听听熟悉的旋律，让自己放松下来。",
  "Music": "音乐",
  "A break from the everyday": "暂时离开日常的另一种方式",
  "Music lets me step away from everyday life for a while. I listen to all kinds of music, from rock and jazz to pop. Different songs bring out different moods, and I am often drawn to the stories and feelings behind them as much as to the melodies.": "听音乐能让我暂时从日常生活中抽离出来。摇滚、爵士、流行，我都喜欢，也愿意听听不同风格的作品。不同的歌会带来不同的情绪；有时打动我的不只是旋律，还有歌曲背后的故事和表达。",
  "← Previous planet": "← 上一颗星球",
  "Next planet →": "下一颗星球 →",
  "And of course, math is still part of this universe.": "当然，数学也一直是这个小宇宙的一部分。",
  "Say hello:": "联系我：",
  "Previous": "上一页",
  "Next": "下一页",
  "Workshop": "研究思路",
  "Pretraining": "预训练",
  "Refinement": "优化",
  "Architecture": "模型结构",
  "Travelling": "旅行",
  "DCBD2.0 · Standard AUROC": "DCBD2.0 · 常规测试 AUROC",
  "TWOSIDES · Standard AUROC": "TWOSIDES · 常规测试 AUROC",
  "Benchmark datasets": "基准数据集",
  "Evaluation metrics": "评估指标",
  "1 · The Question": "1 · 核心问题",
  "2 · The Idea": "2 · 方法思路",
  "3 · My Notes": "3 · 我的记录",
  "Explore the CIDR-DDI project": "了解 CIDR-DDI 的研究过程",
  "Refund status tracking": "退税进度",
  "My Contribution": "我的工作",
  "Co-first author": "共同第一作者",
  "Co-first Author": "共同第一作者",
  "Inside CIDR-DDI": "CIDR-DDI 的模型结构",
  "Explore the technical details behind CIDR-DDI.": "看看 CIDR-DDI 背后的技术设计。",
  "hey, that's me": "关于我",
  "things I've built": "我做过的项目",
  "Hey, I'm Shiyun!": "你好，我是诗韵。",
  "In 2027, I'll join Beihang University's School of Artificial Intelligence to continue studying mathematics and explore its connections with AI.": "2027年，我将进入北京航空航天大学人工智能学院继续学习，进一步探索数学与人工智能的交叉方向。",
  "We start with a drug's molecular structure. The model represents atoms as nodes and chemical bonds as edges, then learns patterns in how the molecule is put together.": "我们先从药物的分子结构入手。模型会把原子和化学键组织成一张图，从中学习分子的组成方式和结构特征。",
  "We also look at the drug's targets and its biomedical descriptions. These sources provide information that the molecular structure alone cannot capture.": "除了分子结构，我们还会查看药物作用的靶点，以及研究者对它的生物医学描述。这些信息能补充分子结构本身无法呈现的内容。",
  "A drug's structure, targets, and description each provide a different kind of information. We first let the model learn from each source separately, then bring together the representations that belong to the same drug.": "分子结构、作用靶点和文字描述分别提供不同的信息。我们先让模型分别学习这些线索，再把属于同一种药物的信息对应起来。",
  "Contrastive learning pairs a drug's structural representation separately with its target representation and its text representation.": "通过对比学习，分别将同一种药物的分子结构表示与它的靶点表示、文本表示配对。",
  "Within System 2, Drug A's target and text representations form a positive pair.": "在系统 2 中，药物 A 的靶点表示和文本表示构成一组正样本对。",
  "Keep everyone's receipts together and see who paid for each purchase.": "集中整理同行人的票据，也能查看每笔消费由谁支付。",
  "Practicing calligraphy helps me slow down. I put aside the day's distractions and focus on the brush, the characters, and the movement of each stroke. For a while, my attention is right there on the page.": "练书法的时候，我会把杂念暂时放到一边，只专心看着笔尖和纸上的每一笔。等写完一页，心也跟着安静下来。",
  "I read whenever I can find a little time. Sometimes I take a book to a café and spend an afternoon there; other times, I read a few pages in bed after a long day. It's one of the ways I slow down and take a break.": "有空时，我喜欢找本书读一会儿。有时带着书去咖啡馆，找个舒服的位置坐一个下午；有时忙完一天，就在床上读几页。阅读让我从忙碌中暂时抽离，慢下来歇一歇。",
  "I started learning piano in first grade. Over the years, it has become more than a skill to practice; it's one of the ways I unwind. I don't always sit down to master a new piece or get every note right. Sometimes I just play for a while and enjoy having that time to myself.": "我从小学一年级开始学钢琴。学了这么多年，它早已不只是一项需要练习的技能，也成了我放松自己的方式。我不一定每次弹琴都为了练会一首新曲子，或把每个音符都弹准确；有时只是想坐下来弹一会儿，听听熟悉的旋律，让自己放松下来。",

  "Global Workspace": "全局工作空间",
  "Hierarchical Alignment": "层级对齐",
  "DDI Prediction": "相互作用预测",
  "Drug-level Graph & GAT": "药物图与 GAT",
  "Drug-level Graph &amp; GAT": "药物图与 GAT",
  "Enlarge original": "放大原图",
  "Original model architecture": "原始模型结构图",
  "Graph augmentation": "图增强",
  "System 1 · Molecular structure": "系统 1 · 分子结构",
  "System 2 · Biological context": "系统 2 · 生物学背景",
  "← The Idea": "← 研究思路",
  "See how it works": "看看 TaxMate 怎么用",
  "Drug A": "药物 A",
  "Drug B": "药物 B",
  "Technical Deep Dive": "技术细节",
  "← The Question": "← 研究问题",
  "← Workshop": "← 研究思路",
  "My Role →": "我的工作 →",
  "CIDR-DDI · The Idea": "CIDR-DDI · 研究思路",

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
      const next = lead + translated + trail
      if (node.nodeValue !== next) node.nodeValue = next
      lastWritten.set(node, next)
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
    observer.observe(document.body, { childList: true, subtree: true, characterData: true })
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
