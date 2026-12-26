# Collection

Collection 是个人珍藏。左侧栏切换提示词库、探索和我的作品，统一使用图录版式。探索收纳小晴的阁楼和收藏的网站，按用途展开，可搜索名称、网址和用途。

[浏览首页](https://xiaoqingattic.github.io/collection/) · [体验《一树四季》](https://xiaoqingattic.github.io/collection/webgl-scenes.html)

提示词库按手法分组，支持分类、搜索、预览和复制。我的作品只展示能单独体验的作品。两页共用 [条目数据](docs/data/collection-picks.js)，有 `work` 字段的条目会同时出现在作品页。

首页使用小晴 UI 的图标和主题。保存共享原件后，本机自动更新站内副本和首页缓存版本。发布前在库目录运行 `python3 sync.py --check` 核对，将相关文件随本站一起发布。

在「探索 → 随手逛逛」打开[小晴 UI](https://xiaoqingattic.github.io/collection/ui/)，默认以晴蓝水彩展示可交互的基础组件，可切换主题、查找图标、下载组件样式和规范。在相邻的 xiaoqing-ui 库生成样张后，回到本站运行 `python3 scripts/sync_ui.py` 更新公开文件，追加 `--check` 可核对副本。

## 从《光的回声》开始

打开[《光的回声》](https://xiaoqingattic.github.io/collection/light-echo.html)后停留片刻，四幕会自动播放，约一分钟一轮。初潮的浪脊压低成鲸背，进入「潜游」。鲸边向左游边侧翻，尾鳍稍晚一步翻正。它沿弧线游向你。原地抬头，看下颌、胸鳍和腹纹依次掠过头顶。尾鳍扫过，几颗气泡擦过镜头。视线跟着鲸转过去，它在一束斜照的金光里浮起，呼出一缕细雾。水珠在空中舒展开，第一层花瓣下方，还能看见鲸正缓缓下潜。等它游远，花已盛开，进入「花信」。花瓣从尖端散作碎光，最后一瓣收成金滴。水滴落下，涟漪在「余晖」中从暖金转为银蓝。水面升过头顶，远处鲸背上的亮线卷成初潮的浪峰。

随时滚动或按数字键 1–4 接手。按 2 后停留约半分钟，可以完整看到鲸侧翻、掠过头顶，再浮起换气，水雾化成一朵花。右上角可以暂停、继续或复制四幕提示词。[体验《光的回声》](https://xiaoqingattic.github.io/collection/light-echo.html)

想单独看这段转场，在[动效展台](https://xiaoqingattic.github.io/collection/motion-lab.html#light_echo)选 02。预览会在「花信」停留，再选 02 可以重看。

## 挑一个效果玩

| 线上入口 | 可以试什么 | 提示词与参考 |
| --- | --- | --- |
| [动效展台](https://xiaoqingattic.github.io/collection/motion-lab.html#coco) | 在同一页操作三维粒子变形、点击冲击波、路径点亮等小样 | 展开卡片的「提示词与实现」，可单独复制这个效果的提示词 |
| [粒子实验室](https://xiaoqingattic.github.io/collection/particle-lab.html) | 在丝绸流场里拨出旋涡，给黏菌画食物，改写粒子间的吸引力，让三维形态重组，或用声音驱动星云 | 五种模式各有独立链接和可调参数，可在首页提示词库搜索效果名称并复制提示词 |
| [收藏夹](https://xiaoqingattic.github.io/collection/inspo.html) | 按分类翻阅网站、应用和作品集，回看收藏它们的理由 | [风格图谱](https://xiaoqingattic.github.io/collection/style-atlas.html)可单独查阅 |

如果喜欢《光的回声》里的光丝，可以接着玩[丝绸流场](https://xiaoqingattic.github.io/collection/particle-lab.html#silk)，看光丝如何跟随手势卷起。如果喜欢浪与鲸之间的连续变化，可以打开 [3D 形态变形](https://xiaoqingattic.github.io/collection/particle-lab.html#morph3d)，观察另一种散开再重组的节奏。

## 本地预览与检索

在仓库根目录运行以下命令，再用浏览器打开 `http://localhost:4173/docs/` 查看本地改动。

```sh
python3 -m http.server 4173
```

在 Codex 里可以说 `$motion-lab 给我适合表现形态变化的动效`。也可以在仓库根目录按关键词检索动效展台。下面的命令返回线上链接，省略 `--base` 和地址即可生成本地预览链接。

```sh
node .agents/skills/motion-lab/scripts/list.cjs 粒子 --base https://xiaoqingattic.github.io/collection/
```

展台与检索脚本共用[专题目录](docs/data/coco-motion.js)。
