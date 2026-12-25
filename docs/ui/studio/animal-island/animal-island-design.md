# animal-island · 设计规范 (design.md)

> 生成时间：2026-12-25T05:02:52.442Z
> 基于模板：animal-island v2
> StyleBrief：动物岛 / 个人与开发者 / 小晴应用 / cozy
> 稳定性：stable

## ✅ 给 AI / Cursor 的使用指令

在修改或新建任何 UI 组件之前，**必须先完整阅读本文件**，并遵守以下规则：

1. **所有 token（颜色 / 字号 / 间距 / 圆角等）必须使用配套 tokens.css 中的 CSS 变量**，禁止硬编码。
2. 遇到 `MUST` 开头的规则：无条件遵守。
3. 遇到 `NEVER` 开头的规则：严禁违反，没有例外。
4. 修改 UI 前先 `grep` 配套 `animal-island-tokens.css` 确认变量名，避免造成 token 污染。
5. 若需新增组件规范，必须先在设计 Studio 中迭代，再同步到本文件，**不得在代码中自造规则**。

## 资产与写作规则

- **图标体系**：xiaoqing-ui / outline 1.5 / hand-drawn 2.2 / filled 0 / 尺寸锚点 16 · 20 · 28
- **图标说明**：基础图标跟随文字色，网站和标识沿用 SVG 原色。索引见 ../../icons/manifest.json。
- **图像比例**：4:3 · 1:1 · 3:4
- **图像圆角**：图片和 tile 可使用更大的圆角或有机轮廓，但一页只保留一套主轮廓语言。
- **图像阴影**：图片与功能 tile 使用轻下沉阴影；阴影服务触感，不制造厚重漂浮感。
- **文案语气**：warm
- **按钮文案**：按钮优先用清晰动作词，可带轻情境词，但不卖萌、不写空泛口号。
- **错误文案**：错误文案按“发生了什么 / 会影响什么 / 你现在可以怎么做”组织，语气温和但边界明确。

## 目录

- 01. 设计原则 · `stable`
- 02. Token 系统 · `stable`
- 03. 交互状态矩阵 · `stable`
- 04. 组件规范 · `stable`
- 04a. 表单规范 · `stable`
- 05. 核心模式 · `stable`
- 06. 页面模板 · `stable`
- 07. 响应式规则 · `stable`
- 08. 无障碍规范 · `stable`
- 09. 动效规则 · `stable`
- 10. 文案规范 · `stable`
- 11. 前端工程规范

## 01. 设计原则

> 稳定性：`stable`

### 核心理念
- **克制**：在自然、温暖和玩味感之上保持低压表达；装饰只服务亲和感，不抢主任务。
- **稳定**：通过圆角容器、厚边和按压阴影建立层级；同类控件的按压反馈必须一致。
- **现代**：允许有机轮廓、暖色表面和插画感，但语义、结构和可访问性优先于造型。
- **专业**：语气友好但不幼态化；功能规则清楚，避免把产品做成只有氛围的玩具页面。

### ✅ MUST（Do）
- **MUST 通过透明度和边框建立层级**：允许暖米色表面、厚边和下沉阴影共同表达层级，但对比度必须先过线。
- **MUST 主色只用于关键强调**：青绿色只用于开关、确认态和少量关键 CTA；大面积主色会破坏放松感。
- **MUST 保持工作台密度**：页面可以更松弛，但信息层次仍要清楚，不把留白变成效率损耗。
- **MUST 状态矩阵保持一致**：按压、悬停、选中、禁用的信号必须统一，不因造型变化而改变交互语义。

### ❌ NEVER（Don't）
- **NEVER 不要做厚重卡片墙**：可以圆润，但不能靠多层实心彩卡堆出层级；优先一层主面板 + 少量强调块。
- **NEVER 不要把 hover 做成 selected**：hover 只提供轻提醒；selected/current 需要更稳定的面、描边或图标同步变化。
- **NEVER 不要把页面标题和 shell 说明混成一套**：自然系不等于到处都像贴纸标题；页面标题、说明和装饰文案必须分层。
- **NEVER 不要用颜色作为唯一信号**：开关、错误、选中都要同时配合文字、形状或 icon，不能只靠配色传达。

## 核心理念

小晴的界面定位是**长期陪伴型 AI 工作台**，视觉语言在"专业工具"与"温度陪伴"之间取平衡。四条核心原则：**克制、稳定、现代、专业**。

这四条同时成立——任何单独强调一条都会失衡。例如只强调"现代"会走向炫技浮夸；只强调"专业"会走向冷硬不友好。

## 使用边界

- 大部分视觉决策都可以通过"这样做是否更克制 / 更稳定 / 更现代 / 更专业"来自检
- 遇到冲突时，**稳定优先于现代**——宁可少一点装饰，不能牺牲可读性与一致性

## 02. Token 系统

> 稳定性：`stable`


本节的 token 值见 frontmatter。以下是使用规则的文字说明。

## Color 使用边界

- `brand` 色只用于关键操作与当前位置指示；频率 ≤ 15%
- `neutral` 承担界面 70%+ 面积，保证整体克制感
- `feedback` 色（success/warning/danger/info）**只出现在状态反馈**，不作品牌色

## Typography 使用边界

- 字号 6 档：`display / headline / title / body / label / caption`
- `body` 作为正文基准（15px），不得小于 14px
- 中英混排优先使用 `Inter` + `PingFang SC` 组合

## Spacing 与 Radius

- Spacing 基数 `4px`，阶梯 9 档（0/4/8/12/16/24/32/40/48）
- Radius 6 档 + pill + bubble；组件映射固定：`button→md`, `card→lg`, `dialog→xl`
- 禁止自造非阶梯值

## 03. 交互状态矩阵

> 稳定性：`stable`

| 状态 | 触发 | 视觉 | 适用组件 |
|------|------|------|----------|
| `default` | 初始静止状态 | 基础样式，无额外强调 | 所有可交互组件 |
| `hover` | 鼠标悬停 | 轻背景、轻提亮或 1px 轻抬起；不可比 selected 更亮 | 按钮、列表、导航 |
| `pressed` | 按下 | 短促下压、阴影变浅或位移 1-2px；重点传达按压感而非弹跳感 | 按钮、可点击列表项 |
| `focus-visible` | 键盘焦点 | 暖黄色 ring + 清晰边界；不可与错误态混淆 | 输入、按钮、导航 |
| `selected` | 集合中已选中 | 主色边框或品牌胶囊面 | tabs、segmented、list item |
| `current` | 当前主路由位置 | 左侧指示条（2px）+ 轻品牌面 | 一级导航（限一处） |
| `open` | 展开或显式打开 | 保持标题稳定，仅通过 disclosure 图标 / 展示区变化表达 | drawer、accordion、popover |
| `disabled` | 不可交互 | opacity 0.5，禁用 hover / pressed | 按钮、输入、切换 |
| `loading` | 等待中 | 保持尺寸稳定，显示占位或 spinner | 按钮、列表、面板 |
| `error` | 异常状态 | 错误色边框与明确说明文案 | 输入、notice、表单 |

- **MUST** hover 视觉强度不得高于 selected
- **MUST** selected 是集合语义（"已选中"），current 是路由语义（"当前所在"），不得互换
- **MUST** focus-visible 必须显式存在；不能仅靠细微色差
- **MUST** loading / disabled 不允许改变布局尺寸

状态共 10 种：`default / hover / pressed / focus-visible / selected / current / open / disabled / loading / error`。见 frontmatter matrix。

## 关键区分

- **selected vs current**：selected 是集合语义（tabs、列表）；current 是路由语义（一级导航）。**不得互换**
- **hover vs selected**：hover 视觉强度必须弱于 selected，否则用户会把 hover 误认为已选中
- **focus-visible 必须存在**：3px ring 宽度是硬约束，不能为了"好看"而省略

## 04. 组件规范

> 稳定性：`stable`

### button
> 用于确认、开始和轻松任务触发；可更圆润，但仍然保持唯一焦点和动作优先级

- **variants**: `primary` · `secondary` · `ghost` · `destructive` · `text-link`
- **sizes**: `xs` · `sm` · `md` · `lg`
- **shape**: `radius-pill`
- **states**: `default` · `hover` · `pressed` · `focus-visible` · `disabled` · `loading`
- **slots**: `leadingIcon` · `label*` · `trailingIcon`

| prop | type | required | description |
|------|------|----------|-------------|
| `variant` | `enum[primary|secondary|ghost|destructive]` | yes | 主次 / 幽灵 / 危险 四类，同屏 primary 只允许一个 |
| `size` | `enum[xs|sm|md]` | no | 默认 md；密集工具条可选 sm / xs |
| `type` | `enum[button|submit|reset]` | no | 原生 type；表单提交必须显式 submit |
| `loading` | `boolean` | no | 加载态；宽高保持不变，disable 交互 |
| `disabled` | `boolean` | no | 置灰并禁用；不得同时配合 loading 显示不一致状态 |

- ✅ **MUST** 所有 variant 必须定义 default/hover/focus-visible/pressed/disabled 五个状态
- ✅ **MUST** 文案使用动词开头（2-8 个字）
- ✅ **MUST** icon-only 按钮必须补 aria-label 或 title
- ✅ **MUST** loading 状态保持宽高稳定，不跳动
- ✅ **MUST** primary 可以使用暖米色按钮面 + 下沉阴影表达按压感
- ✅ **MUST** 同屏只允许一个最高权重按钮，避免像贴纸墙一样同时抢眼
- ✅ **MUST** hover 与 pressed 的差异必须清楚可感知，但位移不超过 2px
- ✅ **MUST** 没有图标资源时仍可只靠文字独立成立

- ❌ **NEVER** 同一屏出现 ≥ 2 个 primary
- ❌ **NEVER** ghost 承载确认类操作（视觉权重不足）
- ❌ **NEVER** 在 link 内嵌套 button
- ❌ **NEVER** 用按钮表达状态（请用 badge）
- ❌ **NEVER** 为了复刻游戏质感牺牲文本对比度
- ❌ **NEVER** 同一组按钮同时混用厚边按钮和纯文字按钮作为主操作
- ❌ **NEVER** 把危险动作做成和日常操作同样温和的视觉权重

**A11y**：
- focus-visible 清晰可见（3px ring）
- 最小触摸目标 36×36

```html
<button
  type="button"
  class="app-button app-button--primary app-button--island"
  data-rule-id="components.button.primary"
>
  开始整理
</button>
```

### input
> 用于搜索、命名、设置项输入；强调圆角壳体、暖底和清晰可恢复的状态

- **variants**: `text` · `textarea` · `search` · `inline-setting`
- **sizes**: `sm` · `md` · `lg`
- **shape**: `radius-pill`
- **states**: `default` · `hover` · `focus-visible` · `disabled` · `error`
- **slots**: `label*` · `prefix` · `suffix` · `helper` · `error`

| prop | type | required | description |
|------|------|----------|-------------|
| `type` | `enum[text|email|password|number|search|tel|url]` | no | 原生 input type；非 text 时务必给合适的 inputmode |
| `value` | `string` | no | 受控值；未受控时由组件内部维护 |
| `placeholder` | `string` | no | 示例值；**不得**承担 label 语义 |
| `required` | `boolean` | no | 必填；必填标记不能只用颜色表达 |
| `disabled` | `boolean` | no |  |
| `invalid` | `boolean` | no | 与 error slot 同步；true 时渲染 error 外观与 aria-invalid |

- ✅ **MUST** label 与 field 明确关联（<label for> 或 aria-labelledby）
- ✅ **MUST** error 文案说明问题和恢复路径
- ✅ **MUST** error 使用 aria-describedby 关联到 field
- ✅ **MUST** 输入壳体允许使用暖色底 + 轻下沉阴影，但必须保留清晰边界
- ✅ **MUST** clear 动作必须是真按钮，不得继续使用 span 模拟点击
- ✅ **MUST** 搜索输入与设置输入可共用壳体语言，但 label、hint、error 的关联规则一致

- ❌ **NEVER** placeholder 代替 label
- ❌ **NEVER** 错误只靠边框颜色表达（无文字说明）
- ❌ **NEVER** 输入区高度随内容跳动
- ❌ **NEVER** placeholder 充当标题或帮助文案的全部内容
- ❌ **NEVER** 用高饱和描边制造焦点，导致和 warning/error 混淆

**A11y**：
- focus ring 不依赖细微色差
- 必填标记不能只用颜色

```html
<div class="app-field app-field--island" data-rule-id="components.input.search">
  <label for="search" class="app-field__label">搜索岛民档案</label>
  <div class="app-input-shell">
    <span class="app-input-shell__prefix" aria-hidden="true">⌕</span>
    <input id="search" type="search" class="app-input" placeholder="名字、标签或地点" />
    <button type="button" class="app-input-shell__clear" aria-label="清空搜索">×</button>
  </div>
</div>
```

### select
> 从预定义选项中选择；复杂筛选用 filter chip 或 menu

- **variants**: `default` · `searchable`
- **sizes**: `sm` · `md`
- **shape**: `radius-md`
- **states**: `default` · `hover` · `focus-visible` · `open` · `disabled`
- **slots**: `label*` · `trigger*` · `option*` · `empty`

| prop | type | required | description |
|------|------|----------|-------------|
| `options` | `Array<{ value: string; label: string; disabled?: boolean }>` | yes | 选项列表；超过 20 项必须启用 searchable |
| `value` | `string` | no | 当前选中值；closed 态必须可见 |
| `searchable` | `boolean` | no | 启用搜索过滤；选项 > 8 时推荐开启 |
| `placeholder` | `string` | no | 未选中时的占位文案 |
| `disabled` | `boolean` | no |  |

- ✅ **MUST** 选项数 > 8 必须支持搜索
- ✅ **MUST** 当前选中值在 closed 态可见
- ✅ **MUST** trigger 使用 role="combobox" + aria-expanded + aria-controls

- ❌ **NEVER** 用 select 承担多选（请用 checkbox group 或 multi-select）
- ❌ **NEVER** 选项数量超过 20 仍用单层 select（请用搜索或分组）

```html
<div class="app-field" data-rule-id="components.select.default">
  <label id="region-label" class="app-field__label">所在地区</label>
  <button
    type="button"
    role="combobox"
    aria-labelledby="region-label"
    aria-expanded="false"
    aria-controls="region-listbox"
    class="app-select__trigger"
  >
    请选择
  </button>
  <ul id="region-listbox" role="listbox" hidden>
    <li role="option">华东</li>
    <li role="option">华北</li>
  </ul>
</div>
```

### card
> 用于容纳信息、工具块和 app-tile；可以更像柔软容器，但仍然遵循单层主 surface

- **variants**: `surface` · `subtle` · `soft` · `overlay` · `app-tile` · `title-pill`
- **sizes**: `padding-none` · `padding-sm` · `padding-md` · `padding-lg`
- **shape**: `radius-lg`
- **states**: `default` · `emphasized` · `selected-context`
- **slots**: `header` · `media` · `body*` · `footer`

| prop | type | required | description |
|------|------|----------|-------------|
| `variant` | `enum[surface|subtle|soft|overlay]` | no | 默认 surface；subtle/soft 用于列表式密排，overlay 用于弹层内部 |
| `padding` | `enum[none|sm|md|lg]` | no | 默认 md；列表项型卡片用 sm |
| `interactive` | `boolean` | no | 整卡可点击；true 时补 role=button + keyboard 支持 |

- ✅ **MUST** 同层列表只保留一种 panel 语言
- ✅ **MUST** 列表滚动区内边距写在 body，不写在 shell
- ✅ **MUST** interactive 卡片整体为一个可聚焦目标（单一 tab stop）
- ✅ **MUST** app-tile 只用于快捷入口、功能汇总和轻量强调，不拿来承载长文本
- ✅ **MUST** 彩色卡片只占局部，不得整页扩散成背景语言
- ✅ **MUST** 可点击卡片必须是一整个可聚焦目标，而不是 div + onClick

- ❌ **NEVER** card 嵌套 card（避免"厚重卡片墙"）
- ❌ **NEVER** 通过叠加实色背景制造层级（请用透明度 + 边框）
- ❌ **NEVER** blur 牺牲对比度换取质感
- ❌ **NEVER** 把 10+ 种颜色枚举直接当作全局 card variant 主干
- ❌ **NEVER** 在数据密集页面用高饱和彩卡替代信息层次

```html
<a href="/photos" class="app-card app-card--app-tile" data-rule-id="components.card.app-tile">
  <span class="app-card__emoji" aria-hidden="true">📷</span>
  <span class="app-card__title">照片整理</span>
</a>
```

### dialog
> 用于确认、短流程说明和温和但明确的阻断操作；允许有机轮廓，但不改变交互基线

- **variants**: `modal` · `confirmation` · `organic`
- **sizes**: `sm` · `md` · `lg`
- **shape**: `radius-2xl`
- **states**: `default` · `open` · `closing`
- **slots**: `title*` · `description` · `body` · `actions*`

| prop | type | required | description |
|------|------|----------|-------------|
| `open` | `boolean` | yes | 控制显示；open→true 时自动 focus trap 并 autoFocus 非危险按钮 |
| `size` | `enum[sm|md|lg]` | no | 默认 md；confirmation 用 sm |
| `dismissibleOnEsc` | `boolean` | no | 默认 true；允许 Esc 关闭 |
| `dismissibleOnMask` | `boolean` | no | 默认 false；避免误关导致已输入内容丢失 |
| `onClose` | `(reason: 'esc'|'mask'|'action') => void` | yes |  |

- ✅ **MUST** 标题清晰说明"你正在做什么"
- ✅ **MUST** 危险操作用 destructive 按钮，且不作为默认焦点
- ✅ **MUST** Esc 关闭；遮罩点击默认不关闭（避免误操作）
- ✅ **MUST** 打开时 focus 落在非危险按钮；关闭后焦点回到触发点
- ✅ **MUST** organic 仅是造型变体，不改变 mask、Esc、focus return 等行为基线
- ✅ **MUST** 标题、说明和动作区之间保持宽松但稳定的垂直节奏
- ✅ **MUST** footer 默认一主一次，不允许两个 primary 并列

- ❌ **NEVER** dialog 套 dialog
- ❌ **NEVER** dialog 承载长表单（请用 drawer 或独立页）
- ❌ **NEVER** "确定 / 取消"这种空词按钮
- ❌ **NEVER** 因追求 blob 外轮廓而压缩可读区域
- ❌ **NEVER** 默认允许 mask click 关闭并导致用户误失输入

```html
<div
  role="dialog"
  aria-modal="true"
  aria-labelledby="island-dialog-title"
  aria-describedby="island-dialog-desc"
  class="app-dialog app-dialog--organic"
  data-rule-id="components.dialog.organic"
>
  <h2 id="island-dialog-title">要把这张便签收进背包吗？</h2>
  <p id="island-dialog-desc">收起后仍可从“今天的安排”里再次找到，不会丢失。</p>
  <footer class="app-dialog__actions">
    <button type="button" class="app-button app-button--ghost">先放着</button>
    <button type="button" class="app-button app-button--primary">收进背包</button>
  </footer>
</div>
```

### table
> 结构化数据展示；复杂筛选请抽出到顶部工具栏

- **variants**: `plain` · `striped` · `compact`
- **sizes**: `sm` · `md`
- **shape**: `radius-lg`
- **states**: `default` · `row-hover` · `row-selected` · `sort-active` · `loading` · `empty`
- **slots**: `toolbar` · `columnHeader*` · `row*` · `empty` · `pagination`

| prop | type | required | description |
|------|------|----------|-------------|
| `columns` | `Array<{ key: string; title: string; width?: string; sortable?: boolean; fixed?: 'left'|'right' }>` | yes |  |
| `rows` | `Array<Record<string, unknown>>` | yes |  |
| `rowKey` | `string | ((row) => string)` | yes | 每行稳定 key；禁止用 index |
| `sort` | `{ key: string; order: 'asc'|'desc' }` | no |  |
| `selection` | `enum[none|single|multiple]` | no |  |
| `loading` | `boolean` | no | loading 时保持行高骨架，不空白闪烁 |

- ✅ **MUST** 表头固定（sticky）当行数 > 10
- ✅ **MUST** 排序状态显式图标 + aria-sort
- ✅ **MUST** 空态三段式：这里是什么 / 为什么空 / 下一步
- ✅ **MUST** 批量选择必须显示"已选 N 条"统计

- ❌ **NEVER** 把操作列做得比数据列更显眼
- ❌ **NEVER** 列宽全部自适应（关键列必须固定宽度）
- ❌ **NEVER** 行内放多个主操作（请用 more-menu 收敛）

```html
<table class="app-table" data-rule-id="components.table.plain">
  <thead>
    <tr>
      <th scope="col" aria-sort="ascending">名称</th>
      <th scope="col">负责人</th>
      <th scope="col" style="width: 120px">更新时间</th>
    </tr>
  </thead>
  <tbody>
    <tr><td>产品路线图</td><td>小晴</td><td>刚刚</td></tr>
  </tbody>
</table>
```

### nav
> 一级导航（shell）或局部导航；不承担 selected 语义

- **variants**: `rail` · `tabs` · `breadcrumb`
- **sizes**: `md`
- **shape**: `radius-md`
- **states**: `default` · `hover` · `current` · `focus-visible` · `disabled`
- **slots**: `brand` · `item*` · `trailing`

| prop | type | required | description |
|------|------|----------|-------------|
| `variant` | `enum[rail|tabs|breadcrumb]` | yes |  |
| `items` | `Array<{ id: string; label: string; icon?: string; href?: string; disabled?: boolean }>` | yes |  |
| `currentId` | `string` | no | 当前项；rail/tabs 使用 aria-current="page"，breadcrumb 末项使用 aria-current="location" |
| `ariaLabel` | `string` | yes | 多导航并存时用于区分（"主导航" / "页内导航"） |

- ✅ **MUST** 使用 current 语义表达"当前位置"，且只在一级导航出现
- ✅ **MUST** current 同时用指示条（2px）+ 轻品牌面
- ✅ **MUST** 二级导航使用 selected（集合语义）而非 current
- ✅ **MUST** 外层用 <nav aria-label="…"> 包裹

- ❌ **NEVER** hover 强度超过 current
- ❌ **NEVER** 二级导航使用 current
- ❌ **NEVER** 文案频繁随页面状态变义

```html
<nav aria-label="主导航" class="app-nav app-nav--rail" data-rule-id="components.nav.rail">
  <ul>
    <li>
      <a href="/dashboard" aria-current="page" class="app-nav__item">
        <svg class="app-nav__icon" aria-hidden="true"><!-- … --></svg>
        <span>概览</span>
      </a>
    </li>
    <li><a href="/projects" class="app-nav__item">项目</a></li>
  </ul>
</nav>
```

### banner
> 页面级通知 / 状态提示；不用于交互结果反馈（请用 toast）

- **variants**: `info` · `success` · `warning` · `danger`
- **sizes**: `md`
- **shape**: `radius-md`
- **states**: `default` · `dismissible`
- **slots**: `icon` · `title*` · `description` · `actions`

| prop | type | required | description |
|------|------|----------|-------------|
| `variant` | `enum[info|success|warning|danger]` | yes |  |
| `dismissible` | `boolean` | no | 为 true 时渲染关闭按钮（必带 aria-label） |
| `onDismiss` | `() => void` | no |  |
| `role` | `enum[status|alert]` | no | info/success 用 status；warning/danger 用 alert |

- ✅ **MUST** 颜色 + icon + 文字三重信号
- ✅ **MUST** 可关闭时提供明确关闭按钮（aria-label）
- ✅ **MUST** danger/warning 使用 role="alert" 主动播报

- ❌ **NEVER** banner 堆叠（同一区域 ≥ 2）
- ❌ **NEVER** 仅靠色彩区分 info/success/warning
- ❌ **NEVER** 用 banner 表达瞬时操作反馈（请用 toast）

```html
<div
  role="alert"
  class="app-banner app-banner--danger"
  data-rule-id="components.banner.danger"
>
  <svg class="app-banner__icon" aria-hidden="true"><!-- … --></svg>
  <div class="app-banner__body">
    <strong class="app-banner__title">同步失败</strong>
    <p class="app-banner__description">最近一次同步在 12 分钟前失败，可能是凭证过期。</p>
  </div>
  <button type="button" class="app-button app-button--secondary">重新同步</button>
</div>
```

### emptyState
> 空态页必须同时回答三问：这里是什么 / 为什么现在为空 / 下一步能做什么

- **variants**: `default` · `illustration`
- **sizes**: `md` · `lg`
- **shape**: `radius-lg`
- **states**: `default`

- ✅ **MUST** 三段式文案（标题 + 描述 + CTA 或下一步提示）
- ✅ **MUST** 保留基础容器尺寸（避免闪烁）

- ❌ **NEVER** 只显示一行"暂无数据"
- ❌ **NEVER** 空态用 error 语气

### loadingState
> 加载中状态：保持骨架稳定，显示占位或 spinner

- **variants**: `inline` · `skeleton` · `full-panel`
- **sizes**: `sm` · `md` · `lg`
- **shape**: `inherit`
- **states**: `default`

- ✅ **MUST** 保持容器尺寸不跳动
- ✅ **MUST** 使用 aria-busy 标记
- ✅ **MUST** 超过 3 秒应显示进度或安慰文案

- ❌ **NEVER** 加载中隐藏内容区（造成空白闪烁）
- ❌ **NEVER** 使用大范围转圈动画（请用轻 skeleton）

### badge
> 表达状态、分类和来源；不伪装成按钮或选中态控件

- **variants**: `neutral` · `info` · `success` · `warning` · `danger`
- **sizes**: `sm` · `md`
- **shape**: `radius-pill`
- **states**: `default`

- ✅ **MUST** 颜色 + 文字双信号
- ✅ **MUST** 标签文案尽量短（2-4 字）

- ❌ **NEVER** 作为可点击元素（若需交互请用 chip）
- ❌ **NEVER** 在正文中穿插（打断阅读节奏）
- ❌ **NEVER** 同一位置出现 ≥ 3 个

### chip
> 筛选切换 / 标签选择，可带计数；不承担 shell 级导航

- **variants**: `plain` · `count` · `prominent`
- **sizes**: `sm` · `md`
- **shape**: `radius-pill`
- **states**: `default` · `hover` · `selected` · `focus-visible` · `disabled`

- ✅ **MUST** 使用 role="tablist" / role="tab" 或同等语义
- ✅ **MUST** aria-selected 标记当前筛选
- ✅ **MUST** 带计数时使用 tabular nums

- ❌ **NEVER** chip 当按钮用（触发不可逆动作）
- ❌ **NEVER** 数量过大显示完整数字（请用 99+）

### textarea
> 长文本输入；适合备注、说明和多段内容，不承担结构化表单布局

- **variants**: `default` · `autosize`
- **sizes**: `md` · `lg`
- **shape**: `radius-md`
- **states**: `default` · `hover` · `focus-visible` · `disabled` · `error`
- **slots**: `label*` · `helper`

| prop | type | required | description |
|------|------|----------|-------------|
| `rows` | `number` | no | 初始展示行数 |
| `resize` | `enum[none|vertical]` | no | 调整尺寸策略 |

- ✅ **MUST** 长文本输入默认保留 4-6 行初始高度
- ✅ **MUST** helper 与 error 文案紧邻输入框
- ✅ **MUST** 自动增高只向下扩，不回流主布局

- ❌ **NEVER** 把 textarea 当富文本编辑器
- ❌ **NEVER** 默认允许横向 resize

**Do Not Compose**：
- 不要把 textarea 放在高度不稳定的折叠容器内

**A11y**：
- label 与 field 必须显式关联
- 错误信息通过 aria-describedby 关联

```html
<app-textarea
  label="补充说明"
  rows="5"
  helper="告诉协作者当前上下文和限制条件"
></app-textarea>
```

### checkbox
> 多选型开关；用于独立选项勾选或列表批量选择

- **variants**: `default` · `indeterminate`
- **sizes**: `sm` · `md`
- **shape**: `radius-sm`
- **states**: `default` · `hover` · `selected` · `focus-visible` · `disabled`
- **slots**: `label*` · `description`

| prop | type | required | description |
|------|------|----------|-------------|
| `checked` | `boolean` | yes |  |
| `indeterminate` | `boolean` | no |  |

- ✅ **MUST** 点击热区覆盖 checkbox 与文案整体
- ✅ **MUST** 列表批量选择时支持 indeterminate

- ❌ **NEVER** 把 checkbox 当二元立即生效开关
- ❌ **NEVER** 单个互斥选择使用 checkbox

**A11y**：
- 使用原生 checkbox 语义或 role="checkbox"
- Space 键可切换

```html
<label class="app-checkbox">
  <input type="checkbox" />
  <span>仅显示未完成项</span>
</label>
```

### radio
> 单选项集合；用于 2-5 个互斥选项的显式选择

- **variants**: `default` · `card`
- **sizes**: `sm` · `md`
- **shape**: `radius-md`
- **states**: `default` · `hover` · `selected` · `focus-visible` · `disabled`
- **slots**: `label*` · `description`

| prop | type | required | description |
|------|------|----------|-------------|
| `value` | `string` | yes |  |
| `checked` | `boolean` | yes |  |

- ✅ **MUST** 同组 radio 使用同一命名与排列方式
- ✅ **MUST** 默认选中项清晰可感知

- ❌ **NEVER** 选项超过 5 个仍坚持用 radio
- ❌ **NEVER** 把 radio 做成伪按钮但没有单选语义

**A11y**：
- 同组元素使用 fieldset/legend 或 role="radiogroup"

```html
<app-radio-group label="默认视图">
  <app-radio value="list">列表</app-radio>
  <app-radio value="board">看板</app-radio>
</app-radio-group>
```

### switch
> 立即生效的轻量偏好设置；是 Animal Island 风格里最适合直接吸收的核心组件之一

- **variants**: `default`
- **sizes**: `sm` · `md`
- **shape**: `radius-pill`
- **states**: `default` · `hover` · `selected` · `focus-visible` · `disabled`
- **slots**: `label*` · `helper`

| prop | type | required | description |
|------|------|----------|-------------|
| `checked` | `boolean` | yes |  |
| `loading` | `boolean` | no |  |

- ✅ **MUST** 适用于可即时回滚的轻量设置
- ✅ **MUST** 开关状态与说明文案同步更新
- ✅ **MUST** track 与 thumb 的状态变化清楚，同步文案说明开启后的影响
- ✅ **MUST** 用于低风险、可回滚、用户能立刻感知结果的设置项
- ✅ **MUST** 旁侧 helper 说明优先写影响而不是实现细节

- ❌ **NEVER** 危险操作或不可逆操作使用 switch
- ❌ **NEVER** 无说明就让用户猜开启后影响
- ❌ **NEVER** 危险操作或需要二次确认的开关直接使用 switch
- ❌ **NEVER** 只显示“开/关”，不解释开了之后会发生什么

**A11y**：
- 使用 role="switch" 并同步 aria-checked

```html
<label class="app-switch-row" data-rule-id="components.switch.default">
  <span class="app-switch-row__content">
    <strong>自动整理照片</strong>
    <span>开启后会把新截图按地点自动归档</span>
  </span>
  <button type="button" role="switch" aria-checked="true" class="app-switch">开</button>
</label>
```

### toast
> 轻量结果反馈；适合保存成功、同步完成、轻量失败提醒

- **variants**: `info` · `success` · `warning` · `danger`
- **sizes**: `sm` · `md`
- **shape**: `radius-md`
- **states**: `default`
- **slots**: `title*` · `message`

| prop | type | required | description |
|------|------|----------|-------------|
| `duration` | `number` | no | 自动关闭时长（ms） |

- ✅ **MUST** 文案先说结果，再说补充影响
- ✅ **MUST** 可撤销操作必须提供 secondary action

- ❌ **NEVER** 把需要用户决策的信息做成自动消失 toast
- ❌ **NEVER** 同时堆叠超过 3 条 toast

**A11y**：
- 重要提示使用 aria-live="assertive"
- 成功提示使用 aria-live="polite"

```html
<app-toast variant="success" title="已保存设置">
  新规则会在下一次运行时生效
</app-toast>
```

### progress
> 进度反馈；用于上传、生成、迁移或多步执行过程

- **variants**: `linear` · `stepped`
- **sizes**: `sm` · `md`
- **shape**: `radius-pill`
- **states**: `default` · `loading`

| prop | type | required | description |
|------|------|----------|-------------|
| `value` | `number(0-100)` | yes |  |
| `label` | `string` | no |  |

- ✅ **MUST** 百分比与文案含义保持一致
- ✅ **MUST** 超过 5 秒的等待优先展示 progress 而不是 spinner

- ❌ **NEVER** 用伪进度误导用户
- ❌ **NEVER** 只显示动画条但没有当前阶段说明

**A11y**：
- 使用 role="progressbar" 并提供 aria-valuenow

```html
<app-progress value="64" label="正在生成 design.md"></app-progress>
```

### panel
> 工作台级信息容器；适合 inspector、settings section、tool block

- **variants**: `surface` · `bordered` · `overlay`
- **sizes**: `sm` · `md` · `lg`
- **shape**: `radius-lg`
- **states**: `default` · `hover`
- **slots**: `header` · `body*` · `footer`

- ✅ **MUST** header、body、footer 间距节奏固定
- ✅ **MUST** 同层 panel 只保留一套边界语言

- ❌ **NEVER** panel 内再套同等权重 panel
- ❌ **NEVER** 用 panel 代替页面级 layout

**Do Not Compose**：
- 不要让 panel 同时承担页面导航与内容容器职责

```html
<app-panel>
  <header>成员权限</header>
  <div>在这里配置角色、范围与默认权限。</div>
</app-panel>
```

### drawer
> 侧边抽屉；用于不中断主上下文的编辑、详情查看与批注

- **variants**: `default` · `inspector`
- **sizes**: `sm` · `md` · `lg`
- **shape**: `radius-xl`
- **states**: `default` · `open` · `closing`
- **slots**: `header*` · `body*` · `footer`

- ✅ **MUST** 与主画布保持明确层级，不遮挡关键导航
- ✅ **MUST** 编辑型 drawer 使用固定 footer 承载主操作

- ❌ **NEVER** drawer 套 drawer
- ❌ **NEVER** 用 drawer 承载跨页面长流程

**A11y**：
- 开启时焦点进入 drawer，关闭后回到触发点

```html
<app-drawer title="编辑成员">
  <member-form></member-form>
</app-drawer>
```

### tooltip
> 瞬时补充说明；只解释当前控件，不承载关键操作

- **variants**: `default`
- **sizes**: `sm`
- **shape**: `radius-sm`
- **states**: `default` · `open`

| prop | type | required | description |
|------|------|----------|-------------|
| `placement` | `enum[top|right|bottom|left]` | no |  |
| `trigger` | `enum[hover|focus]` | no |  |

- ✅ **MUST** tooltip 文案简短，只解释当前元素
- ✅ **MUST** hover 和 focus 都能触发同等信息

- ❌ **NEVER** 把关键说明藏进 tooltip
- ❌ **NEVER** tooltip 中放按钮或表单

**A11y**：
- 使用 aria-describedby 关联触发器与 tooltip

```html
<app-tooltip content="只会同步当前 workspace 下的规则文件">
  <app-icon name="info"></app-icon>
</app-tooltip>
```

### segmentedControl
> 局部上下文切换；适合 tab-like 视图切换与轻量过滤

- **variants**: `default` · `count`
- **sizes**: `sm` · `md`
- **shape**: `radius-pill`
- **states**: `default` · `hover` · `selected` · `focus-visible` · `disabled`
- **slots**: `label*` · `count`

| prop | type | required | description |
|------|------|----------|-------------|
| `value` | `string` | yes |  |
| `options` | `Array<{value:string,label:string}>` | yes |  |

- ✅ **MUST** selected 语义只表达当前集合视图，不表达路由 current
- ✅ **MUST** 轨道与分段胶囊的层级保持稳定

- ❌ **NEVER** 用 segmented-control 替代一级导航
- ❌ **NEVER** 每个 segment 宽度差异过大

**A11y**：
- 使用 role="tablist" 或等价集合语义

```html
<app-segmented-control
  [options]="viewOptions"
  value="overview"
></app-segmented-control>
```

### list
> 通用内容列表；适合消息、记录、资源卡和轻数据流

- **variants**: `plain` · `divided` · `inset`
- **sizes**: `sm` · `md`
- **shape**: `radius-lg`
- **states**: `default` · `hover` · `selected` · `loading` · `empty`

- ✅ **MUST** item 节奏、截断和 meta 对齐保持一致
- ✅ **MUST** 选中项与 hover 项使用不同语义信号

- ❌ **NEVER** 同一列表混用两种完全不同的 item 样式
- ❌ **NEVER** 列表空态与错误态混为一谈

```html
<app-list>
  <app-list-item title="设计规范已更新" meta="2 分钟前"></app-list-item>
</app-list>
```

### errorState
> 错误态容器；用于明确说明失败原因、影响范围和恢复动作

- **variants**: `inline` · `page`
- **sizes**: `md` · `lg`
- **shape**: `radius-lg`
- **states**: `default`

- ✅ **MUST** 至少说明发生了什么、影响什么、下一步可做什么
- ✅ **MUST** 危险语气只用于真实失败，不滥用

- ❌ **NEVER** 只显示错误码不给恢复建议
- ❌ **NEVER** 用 errorState 承载空态

**A11y**：
- 重要错误使用 role="alert"

```html
<app-error-state
  title="无法加载规则书"
  description="网络中断，稍后重试或检查后端服务状态。"
></app-error-state>
```

### avatar
> 用户头像；展示用户身份标识，支持图片、fallback 字母和状态点，不承担按钮或链接语义

- **variants**: `circle` · `rounded` · `square`
- **sizes**: `xs` · `sm` · `md` · `lg`
- **shape**: `radius-full`
- **states**: `default` · `loading` · `fallback`
- **slots**: `image` · `fallback` · `statusIndicator`

| prop | type | required | description |
|------|------|----------|-------------|
| `src` | `string` | no | 头像图片 URL；不提供时直接显示 fallback |
| `alt` | `string` | yes | 图片描述；仅装饰用途时传 "" 并配合 role="presentation" |
| `fallbackText` | `string` | no | 图片失败时显示的字母缩写（如"晴"或"XQ"）；最多两个字符 |
| `shape` | `enum[circle|rounded|square]` | no | 默认 circle；产品 / 工具场景可用 rounded / square |
| `size` | `enum[xs|sm|md|lg]` | no | 默认 md；xs=24px, sm=32px, md=40px, lg=56px |
| `status` | `enum[online|offline|busy|away]` | no | 状态点语义；颜色必须同时配文字标签，不能只靠颜色区分 |

- ✅ **MUST** alt 必填；纯装饰场景传 "" 并加 role="presentation"
- ✅ **MUST** 图片加载失败时必须渲染 fallback，不能只显示断图 alt 文字
- ✅ **MUST** fallback 字母基于用户真实姓名生成，不写死默认值
- ✅ **MUST** status 点的颜色必须同时有文字标签（aria-label 或 visually-hidden）

- ❌ **NEVER** avatar 承担按钮语义（若需点击请用 button 包裹）
- ❌ **NEVER** 仅靠颜色区分不同 status（必须同时加文字标签）
- ❌ **NEVER** 在紧凑列表中使用 lg 尺寸

**A11y**：
- alt 属性必须正确填写或用空字符串 + role="presentation" 标记装饰性
- status 指示器需配 aria-label 描述状态含义
- 包裹为可点击元素时整体 button/a 必须有可访问标签

```html
<!-- 带 fallback 和状态点的圆形头像 -->
<span
  class="app-avatar app-avatar--circle app-avatar--md"
  data-rule-id="components.avatar.circle"
>
  <img
    src="/uploads/avatar/xq.png"
    alt="小晴"
    class="app-avatar__image"
    onerror="this.hidden=true; this.nextElementSibling.hidden=false"
  />
  <span class="app-avatar__fallback" hidden aria-hidden="true">晴</span>
  <span
    class="app-avatar__status app-avatar__status--online"
    aria-label="在线"
  ></span>
</span>
```

### menu
> 下拉菜单 / 上下文菜单，用于收纳一组操作；不等同于导航，不承担页面路由职责

- **variants**: `dropdown` · `context`
- **sizes**: `sm` · `md`
- **shape**: `radius-md`
- **states**: `default` · `open` · `item-hover` · `item-focus` · `item-disabled` · `closing`
- **slots**: `trigger*` · `item*` · `separator` · `submenu`

| prop | type | required | description |
|------|------|----------|-------------|
| `items` | `Array<{ id: string; label: string; icon?: string; disabled?: boolean; danger?: boolean; shortcut?: string; submenu?: MenuItem[] }>` | yes | 菜单项数组；危险操作使用 danger=true 单独标色 |
| `open` | `boolean` | yes | 受控展开状态 |
| `placement` | `enum[bottom-start|bottom-end|top-start|top-end|right-start|left-start]` | no | 默认 bottom-start；根据视口空间自动翻转 |
| `onSelect` | `(id: string) => void` | yes | 用户选择某项后的回调；关闭菜单动作由父组件处理 |

- ✅ **MUST** Esc 键关闭菜单，焦点回落到 trigger
- ✅ **MUST** 上下箭头键在菜单项间循环导航
- ✅ **MUST** 分组通过 separator 明确区隔
- ✅ **MUST** 危险操作（删除/解除）必须通过视觉 + 文案强调，与普通操作明确区分

- ❌ **NEVER** 菜单套菜单超过 2 级（改用分步流程或独立页）
- ❌ **NEVER** 把菜单当导航组件使用（请用 nav）
- ❌ **NEVER** 菜单内放表单元素（请用 popover 或 drawer）

**A11y**：
- 外层容器使用 role="menu"
- 每个可操作项使用 role="menuitem"（选中型用 role="menuitemcheckbox"）
- 上下箭头键导航；Home/End 跳首尾；Enter/Space 执行
- trigger 必须有 aria-haspopup="menu" + aria-expanded

```html
<!-- dropdown 菜单 -->
<div class="app-menu" data-rule-id="components.menu.dropdown">
  <button
    type="button"
    class="app-button app-button--ghost"
    aria-haspopup="menu"
    aria-expanded="false"
    aria-controls="actions-menu"
  >
    更多操作
  </button>
  <ul id="actions-menu" role="menu" hidden>
    <li role="menuitem" tabindex="-1">重命名</li>
    <li role="menuitem" tabindex="-1">复制链接</li>
    <li role="separator" aria-orientation="horizontal"></li>
    <li role="menuitem" tabindex="-1" class="app-menu__item--danger">删除</li>
  </ul>
</div>
```

### pagination
> 分页控件；用于长列表的分页浏览和跳转，不用于步骤流程导航

- **variants**: `standard` · `simple` · `loadMore`
- **sizes**: `sm` · `md`
- **shape**: `radius-md`
- **states**: `default` · `page-hover` · `page-current` · `page-disabled` · `loading`
- **slots**: `pageButton` · `ellipsis` · `jumpInput`

| prop | type | required | description |
|------|------|----------|-------------|
| `current` | `number` | yes | 当前页码，从 1 开始 |
| `total` | `number` | yes | 数据总条数 |
| `pageSize` | `number` | no | 每页条数；默认 20 |
| `onChange` | `(page: number, pageSize: number) => void` | yes |  |
| `showJumper` | `boolean` | no | 是否展示跳页输入框 |
| `showSizeChanger` | `boolean` | no | 是否展示每页条数切换器；数据量大时推荐开启 |

- ✅ **MUST** 当前页用 aria-current="page" 标记
- ✅ **MUST** 总页数 > 7 时用 ellipsis 折叠，避免过多按钮
- ✅ **MUST** 必须同时提供"上一页"和"下一页"控件，不能只显示数字
- ✅ **MUST** 首页和末页处于边界时对应控件禁用（disabled）

- ❌ **NEVER** 只显示页码数字没有方向控件
- ❌ **NEVER** 在分页按钮的 href 中嵌入完整 URL 查询参数（请用 onChange 回调）
- ❌ **NEVER** 在不需要分页的极少数据（< 1 页）时仍渲染分页控件

**A11y**：
- 外层容器使用 role="navigation" aria-label="分页"
- 当前页按钮加 aria-current="page"
- 禁用按钮使用 disabled 属性，不只是视觉置灰

```html
<nav
  role="navigation"
  aria-label="分页"
  class="app-pagination"
  data-rule-id="components.pagination.standard"
>
  <button type="button" class="app-pagination__prev" aria-label="上一页">‹</button>
  <button type="button" class="app-pagination__page">1</button>
  <button type="button" class="app-pagination__page">2</button>
  <button
    type="button"
    class="app-pagination__page app-pagination__page--current"
    aria-current="page"
  >3</button>
  <span class="app-pagination__ellipsis" aria-hidden="true">…</span>
  <button type="button" class="app-pagination__page">10</button>
  <button type="button" class="app-pagination__next" aria-label="下一页">›</button>
</nav>
```

### datepicker
> 日期选择器（不含时间），支持单日和日期区间两种模式

- **variants**: `single` · `range`
- **sizes**: `sm` · `md`
- **shape**: `radius-md`
- **states**: `default` · `open` · `date-hover` · `date-selected` · `date-in-range` · `date-disabled` · `focus-visible`
- **slots**: `trigger*` · `calendar*` · `footer`

| prop | type | required | description |
|------|------|----------|-------------|
| `value` | `string | [string, string] | null` | no | 受控值；single 传 ISO 日期字符串，range 传 [start, end] |
| `onChange` | `(value: string | [string, string]) => void` | yes |  |
| `min` | `string` | no | 最早可选日期（ISO 格式）；早于此日期的格子禁用 |
| `max` | `string` | no | 最晚可选日期（ISO 格式） |
| `disabledDates` | `(date: string) => boolean` | no | 自定义禁用日期函数；返回 true 表示禁用该日期 |
| `format` | `string` | no | 显示格式；默认 "YYYY-MM-DD" |
| `locale` | `string` | no | 区域设置；影响周起始日和月份/星期显示语言 |

- ✅ **MUST** 键盘左右方向键切换日、上下方向键切换周
- ✅ **MUST** PageUp / PageDown 切换月份、Shift+PageUp / Shift+PageDown 切换年份
- ✅ **MUST** 提供直接文本输入选项（trigger 既是 combobox 又接受 ISO 格式直接输入）
- ✅ **MUST** 禁用日期必须同时加 aria-disabled="true"（不能只靠颜色灰化）

- ❌ **NEVER** 仅用颜色区分周末和工作日（必须同时加文字标签或 aria 标注）
- ❌ **NEVER** 禁用日期只靠灰色视觉不加 aria-disabled
- ❌ **NEVER** 浮层超出视口未自动翻转方向

**A11y**：
- trigger 使用 role="combobox" aria-haspopup="listbox"；日历面板使用 role="dialog"
- 日期格使用 role="gridcell" + tabindex；当前焦点日期有 tabindex="0"
- 月份标题对屏幕阅读器可见（aria-live="polite"）
- Enter / Space 选中当前聚焦日期；Esc 关闭并回到 trigger

```html
<!-- 单日期选择器 -->
<div class="app-datepicker" data-rule-id="components.datepicker.single">
  <label id="start-date-label">开始日期</label>
  <input
    type="text"
    role="combobox"
    aria-labelledby="start-date-label"
    aria-haspopup="dialog"
    aria-expanded="false"
    aria-controls="start-date-calendar"
    placeholder="YYYY-MM-DD"
    class="app-datepicker__trigger"
  />
  <div
    id="start-date-calendar"
    role="dialog"
    aria-modal="true"
    aria-label="选择日期"
    hidden
  >
    <div role="grid" aria-labelledby="calendar-month-title">
      <p id="calendar-month-title" aria-live="polite">2026年4月</p>
      <div role="row">
        <span role="columnheader" aria-label="周日">日</span>
        <!-- ... -->
      </div>
      <div role="row">
        <button
          type="button"
          role="gridcell"
          tabindex="0"
          aria-selected="false"
          class="app-datepicker__day"
        >1</button>
        <!-- ... -->
      </div>
    </div>
  </div>
</div>
```

### accordion
> 问答、说明和轻量设置折叠块；优先基于 details/summary 原生能力实现

- **variants**: `faq` · `settings` · `grouped`
- **sizes**: `md` · `lg`
- **shape**: `radius-lg`
- **states**: `default` · `hover` · `open` · `focus-visible` · `disabled`
- **slots**: `summary*` · `icon` · `content*`

| prop | type | required | description |
|------|------|----------|-------------|
| `open` | `boolean` | no | 受控时使用；非受控优先 details 原生开合 |
| `disabled` | `boolean` | no |  |
| `variant` | `enum[faq|settings|grouped]` | no |  |

- ✅ **MUST** 默认优先 details/summary，只有联动或复杂动画时才升级为自定义组件
- ✅ **MUST** open 态通过图标、背景和内容展开共同表达，不只靠颜色
- ✅ **MUST** 标题区整块可点击，热区覆盖图标与文字

- ❌ **NEVER** 把手风琴做成没有语义结构的 div 堆叠
- ❌ **NEVER** 用夸张旋转或弹跳动画破坏阅读节奏

**A11y**：
- summary 文本保持可读顺序，键盘 Enter/Space 可切换
- 受控模式下同步 aria-expanded 和 aria-controls

```html
<details class="app-accordion app-accordion--faq" data-rule-id="components.accordion.faq">
  <summary class="app-accordion__summary">
    <span class="app-accordion__icon" aria-hidden="true">+</span>
    <span>下雨天的提醒会不会太频繁？</span>
  </summary>
  <div class="app-accordion__content">
    默认只在天气变化明显时提醒；你也可以在“提醒频率”里调低。
  </div>
</details>
```

### divider
> 装饰型或内容型分隔线；没有资源时必须优雅回退到基础 hr

- **variants**: `line` · `decorative` · `illustrated`
- **sizes**: `sm` · `md` · `lg`
- **shape**: `radius-pill`
- **states**: `default`
- **slots**: `label`

| prop | type | required | description |
|------|------|----------|-------------|
| `decorative` | `boolean` | no | true 时允许使用贴纸线、叶片线等装饰资源 |

- ✅ **MUST** 结构分隔优先使用 hr 或 border，装饰版本只做加分项
- ✅ **MUST** 没有插图资源时立即回退到 line，不阻塞实现

- ❌ **NEVER** 把装饰 divider 当成页面唯一层级手段
- ❌ **NEVER** 在高密度表格和表单中滥用 illustrated 版本

**A11y**：
- 结构分隔优先使用 hr；纯装饰资源需 aria-hidden="true"

```html
<hr class="app-divider app-divider--line" data-rule-id="components.divider.line" />
```

### themeCursor
> 根级可选主题光标皮肤；默认关闭，只在低密度、强调氛围的场景开启

- **variants**: `system` · `themed`
- **sizes**: `md`
- **shape**: `none`
- **states**: `default` · `hover-target`

| prop | type | required | description |
|------|------|----------|-------------|
| `mode` | `enum[system|themed]` | yes |  |
| `enabled` | `boolean` | yes |  |

- ✅ **MUST** 默认使用 system；只有明确需要氛围感时才 opt-in themed
- ✅ **MUST** 不得影响文本选择、拖拽、resize、输入光标和可点击热区判断
- ✅ **MUST** 主题资源缺失时自动回退到 system，不影响交互

- ❌ **NEVER** 把 themed cursor 带进编辑器、表单录入或精细拖拽场景
- ❌ **NEVER** 为了追求风格遮挡实际指针热点

**A11y**：
- 需保留系统指针热点与可见性，不得替换为难辨识的装饰图

```html
<body data-cursor-skin="animal" data-rule-id="components.themeCursor.themed">
  <!-- 若资源不可用，自动回退到 system cursor -->
</body>
```


本节 frontmatter 定义了 12 个核心组件的 MUST / NEVER 规则。下面补充通用原则。

## 组件选型原则

- **不要造平行语义的组件**：不要同时存在 `Button` 和 `ActionBar`；不要同时存在 `Card` 和 `Surface`
- **变体 ≤ 5 个**：超过 5 个说明组件职责过杂，应拆分
- **state 覆盖完整**：任何 interactive 组件都必须显式处理 default/hover/focus-visible/disabled 四项

## 组合规则

- Button 不嵌套 Link，Link 不嵌套 Button
- Card 不嵌套 Card
- Dialog 不嵌套 Dialog
- Badge 不作为可点击元素，若需交互请使用 Chip

## 04a. 表单规范

> 稳定性：`stable`

- ✅ **MUST** 每个字段必须有明确的 label（不用 placeholder 代替 label）
- ✅ **MUST** 错误信息使用 aria-describedby 关联到对应字段
- ✅ **MUST** 提交后焦点移到第一个错误字段
- ✅ **MUST** 密码字段提供可见性切换（show/hide）
- ✅ **MUST** 必填字段标注 * 并在表单顶部说明 * 为必填
- ✅ **MUST** 表单节奏可以更松弛，但标题、字段、帮助文案和动作区要保持稳定分组
- ✅ **MUST** 低风险偏好设置优先组合为 toggle row，避免每项都做确认弹窗
- ✅ **MUST** 装饰贴纸、叶片和插图只能出现在组标题或空态，不进入字段骨架

- ❌ **NEVER** 不用颜色作为唯一错误信号（需同时配合 icon 或文字）
- ❌ **NEVER** 不在 placeholder 中放校验规则（放在 helperText 或 label）
- ❌ **NEVER** 不在提交过程中清空已有输入
- ❌ **NEVER** 不把 section-banner 级错误降级为仅 inline 展示
- ❌ **NEVER** 用过多彩色底块覆盖整张表单，导致字段层次消失
- ❌ **NEVER** 把开关、输入、说明混成无标题的一长列设置清单

### 错误提示分级
| 级别 | 触发场景 | 视觉表现 |
|------|----------|----------|
| `field-inline` | 单字段格式必填校验失败 | 边框变 sys.color.danger.border；inline 错误文案出现在字段下方；前缀 icon 提示 |
| `section-banner` | 跨字段联合校验失败（如密码不一致） | 表单顶部 banner 使用 sys.color.warning.surface；同时高亮相关字段 |
| `page-full` | 服务端错误或提交失败 | 页面级 toast + 可重试 CTA；使用 sys.color.danger.surface |

### 提交状态
- **loading**：提交按钮变 loading 态；spinner 替换文字；禁止重复提交
- **success**：跳转或显示 success banner；表单不重置，保留用户输入供确认
- **error**：按钮恢复可交互；错误信息就近展示
- **retry**：保留用户输入；重试不清空

### 预设表单
#### 简单登录表单
> 最小登录场景，2 个字段 + 提交按钮

- `email` [email] 邮箱 \* — 必须是合法邮箱格式
- `password` [password] 密码 \* — 至少 8 位

#### 多字段注册表单
> 标准注册场景，含确认密码与服务条款

- `username` [text] 用户名 \* — 仅允许字母、数字、下划线；3-20 位
- `email` [email] 邮箱 \* — 合法邮箱格式；服务端异步检查唯一性
- `password` [password] 密码 \* — 至少 8 位，包含大写字母和数字
- `confirmPassword` [password] 确认密码 \* — 必须与密码字段一致
- `agreeTerms` [checkbox] 我已阅读并同意《服务条款》 \*

#### 分组设置表单
> 多分组配置场景，使用 fieldset + legend 分区

**外观**
- `theme` [select] 主题 — 选项：light / dark / system
- `density` [select] 界面密度 — 选项：compact / cozy / comfortable

**通知**
- `emailNotifications` [checkbox] 启用邮件通知
- `pushNotifications` [checkbox] 启用推送通知

**个人资料**
- `bio` [textarea] 个人简介 — 最多 200 字


本节 frontmatter 定义了表单级别的全局约定与 3 套预设表单。

## 字段顺序与对齐

- **字段顺序**：按用户认知流排列（先标识性信息，再安全信息，再补充信息）；不按后端字段顺序排列
- **标签对齐**：默认使用顶部标签（`labelPlacement: top`），扫描效率最高；内联紧凑场景可用左侧标签，但同一表单内只保留一种对齐方式
- **字段宽度**：单列全宽为默认；两列布局仅用于视觉关联度高的字段对（如姓 / 名、开始 / 结束时间）

## 错误提示与校验

- **校验时机**：`blur` 触发单字段校验，`submit` 触发全表单校验；有异步校验时加 300ms debounce
- **错误展示位置**：field-inline（字段下方）→ section-banner（表单顶部）→ page-full（页面级），升级条件见 frontmatter errorSeverity
- **错误文案**：说明原因 + 给出修复建议；避免只说"格式不正确"
- **颜色不是唯一信号**：错误状态必须同时使用边框色变化 + icon + 文字说明

## 键盘行为

- `Tab` 顺序与视觉阅读顺序一致（上到下，左到右）
- `Enter` 在单行输入框中触发提交；多行 textarea 中 `Enter` 换行，`Cmd+Enter` 提交
- `Esc` 关闭关联 popover/下拉，不清空输入
- `Space` 切换 checkbox / radio
- 提交后焦点自动移到第一个错误字段

## 无障碍（A11y）

- 每个字段必须有 `<label>` 元素或 `aria-label`；不以 `placeholder` 代替 label
- 错误信息通过 `aria-describedby` 关联到对应字段
- 必填字段使用 `aria-required="true"` + 视觉 `*` 标记
- 分组使用 `<fieldset>` + `<legend>`；屏幕阅读器可感知分组语义
- focus ring 样式：3px solid `var(--sys-focus-ring)`，不得省略

## 预设表单使用指南

frontmatter `forms` 数组包含 3 套最小预设，Cursor 可直接参考生成表单骨架：

- **simple-login**：邮箱 + 密码，适合登录 / 快速验证场景
- **multi-field-registration**：注册全套字段，含联合校验（密码一致性）和条款同意
- **grouped-settings**：使用 fieldset 分组的配置页，适合设置 / 偏好场景

## 05. 核心模式

> 稳定性：`stable`

### Nav Rail / 一级导航
> 负责主模块切换，使用 current 语义，不和页面内部 selected 状态混用

**结构**：
- icon + label
- current indicator
- 可选 badge / counter
- 固定在 shell 左侧
**内容**：
- **MUST** 文案保持稳定，不随页面状态频繁变义
- **MUST** hover 轻于 current
- **MUST** 当前项组合使用轻品牌面与指示条
**状态**：
- default / hover / current / focus-visible / disabled
- current 只用于一级导航
- icon 与文本都需要同步当前态强调

### Segmented Control / 二级导航
> 用于当前模块内上下文切换，selected 是集合语义，不承担主路由 current

**结构**：
- track surface
- segment button
- icon
- label
- optional count
**内容**：
- **MUST** shell 级轨道使用 pill 语言
- **MUST** selected 胶囊面 + 反白文字
- **MUST** 未选中项只允许轻弱文本或极浅背景
**状态**：
- default / hover / selected / focus-visible / disabled
- selected 不再叠加第二套高亮信号
- hover 不得比 selected 更亮

### Page Header / 页面头
> 负责说明当前页面是什么、主操作在哪，不应该比主内容区更重

**结构**：
- title
- description
- actions
- 可选 top-level filters
**内容**：
- **MUST** 页面主标题只出现一次
- **MUST** 描述解释这里能做什么
- **MUST** header 到正文靠 spacing 过渡
**状态**：
- 强调方式始终轻于主内容
- 不额外包大卡片
- 不和 section header 打架

### List Item / 列表项
> 通用可选记录项，强调密度、截断和 selected 稳定性

**结构**：
- optional icon
- title
- summary
- meta
- optional actions
**内容**：
- **MUST** 标题 1 行，摘要 1-2 行
- **MUST** meta / badge 区域位置稳定
- **MUST** 同组列表只保留一种 item 语言
**状态**：
- default / hover / selected / focus-visible
- selected 最多两种强调信号
- error/disabled 只在必要场景出现

### Composer / 输入区
> 输入区是工具区，不应该成为页面主视觉，但要持续稳定可达

**结构**：
- textarea
- attachments area
- actions
- send button
**内容**：
- **MUST** 底部固定或稳定停留
- **MUST** 输入区增长不挤没消息流
- **MUST** 主 CTA 对齐稳定
**状态**：
- default / hover / focus-visible / disabled / error
- loading 不改变布局
- 错误信息近邻展示

### Empty / Loading / Error 三态
> 状态页必须同时回答：这里是什么、为什么现在如此、下一步能做什么

**结构**：
- icon / avatar
- title
- supporting text
- optional action
**内容**：
- **MUST** 空态三段式说明
- **MUST** loading 保持骨架稳定
- **MUST** error 提供恢复动作
**状态**：
- empty / loading / error
- 状态不只靠颜色或图标
- 全局失败优先就地展示

### App Tile Grid / 功能入口宫格
> 适合首页、工具总览或轻量功能中心；强调少量彩色 tile + 稳定分组标题。

**结构**：
- 分组标题
- 2-4 列功能 tile
- 可选最近使用区
**内容**：
- **MUST** tile 标题短、动词化或对象化，1 行内读完
- **MUST** 彩色 tile 控制在局部，不把整页做成彩色棋盘
- **MUST** 没有插画资源时仍能只靠颜色和 icon 成立
**状态**：
- default / hover / pressed / focus-visible

### Settings Toggle Row / 设置行
> 适合一组立即生效的偏好项；左文案右 switch，支持 helper 和细粒度说明。

**结构**：
- 标题 + helper
- 右侧 switch
- 可选子说明
**内容**：
- **MUST** 一行只表达一个影响明确的设置
- **MUST** helper 优先说明“打开后会怎样”
**状态**：
- default / hover / selected / disabled

### Decorative Divider / 装饰分隔
> 用于低密度页面的节奏分隔；没有资源时回退到基础 line divider。

**结构**：
- 可选标题
- 线性分隔或轻插图分隔
**内容**：
- **MUST** 装饰应弱于正文和操作区
- **MUST** 不可替代结构性 border 和 spacing
**状态**：
- default

### Collection Detail / 收藏详情
> 适合单个对象详情、照片/物品档案、卡片化说明页；强调对象主信息、标签和轻操作区。

**结构**：
- 对象头图或图标区
- 标题 + meta + tags
- 正文描述 / 记录 / 关联列表
- 右侧轻操作或底部操作条
**内容**：
- **MUST** 详情页顶部先说明“这是什么”，再给可执行动作
- **MUST** 相关对象和历史记录使用柔和列表，不用厚重卡片堆叠
- **MUST** 装饰元素只停留在头部或分隔处
**状态**：
- default / loading / empty-related / error

### Soft Workbench / 轻量工作台
> 适合需要持续操作但不追求硬核工业感的工作台；保留清晰分栏，减轻压迫感。

**结构**：
- 左侧对象或分组列表
- 中央主舞台
- 右侧提示 / 帮助 / 今日安排
**内容**：
- **MUST** 主舞台依旧是焦点，柔和感来自表面与文案，不来自削弱结构
- **MUST** 右侧区适合提醒、说明和温和 CTA，不盖过主流程
- **MUST** 空态和待办提示可使用轻插图，但必须有清楚下一步
**状态**：
- default / selected / pending / completed


本节 frontmatter 定义了 6 个核心模式。这些是小晴界面反复出现的组合骨架。

**使用原则**：当新页面开始设计时，先对照这 6 个模式看是否已有现成骨架；**禁止每个页面发明自己的布局**。

## 06. 页面模板

> 稳定性：`stable`

### Conversation Stage / 对话页
> 以消息流为核心，chrome 轻，输入区和上下文提示稳定可达

**结构**：
- context bars（可选）
- message stream
- composer
- 左侧 conversation list
- **MUST** 不做外层大卡片 + 内层消息卡片
- **MUST** 消息流随主区伸缩，不锁死固定阅读轨道
- **MUST** composer 保持底部稳定
- **示例**：chat · 小晴对话 · agent 对话流

### Workbench Split / 工作台
> 左列选择、中列主工作区、右侧辅助抽屉三段职责明确

**结构**：
- left list / sidebar
- main stage
- drawer / aside
- **MUST** 右侧辅助区不压过主任务
- **MUST** selected 态不能比主区更重
- **MUST** 窄屏优先主区，详情改覆盖层
- **示例**：dev-agent · workspace · 复杂任务执行页

### List Detail / 列表详情
> 适合配置、对象管理、关系浏览这类"先选对象、再看详情"的页面

**结构**：
- top bar
- left list / filter
- detail / form / read-only content
- **MUST** 未选中态要明确提示下一步
- **MUST** 风险操作与主保存操作视觉分离
- **MUST** 详情区标题与 meta 放在上方集中表达
- **示例**：memory · settings · 数据管理类页面

### Doc / Spec Viewer / 规范页
> 章节目录负责定位，右侧滚动内容区负责阅读和比较

**结构**：
- left chapter nav
- right content stage
- section header + examples + do/don't
- **MUST** 目录 current 态清晰
- **MUST** 内容宽度受控避免超长行
- **MUST** 示例卡与规范说明配对出现
- **示例**：design-system · 审计报告 · 长文档规范页

### Consumer Dashboard
> 轻松型首页或生活工具工作台，强调功能入口宫格、今日摘要和设置入口。

**结构**：
- Header（欢迎语 + 今天的摘要）
- App Tile Grid
- 最近活动 / 提醒列表
- 设置与偏好区
- **MUST** 色彩重点集中在功能入口宫格和轻量提醒，不扩散到整个主区
- **MUST** 装饰 divider 只出现在分组之间，不进入高密度列表内部
- **示例**：生活记录首页 · 个人小工具台 · 轻量收藏整理首页

### Island Home / 岛屿首页
> 面向欢迎页、个人首页或主题产品首页；强调今日摘要、功能入口和轻量陪伴感。

**结构**：
- 头部欢迎区（标题、当日信息、1 个主动作）
- App Tile Grid
- 今日提醒 / 最近活动
- 轻量偏好设置或快捷入口
- **MUST** 欢迎区可以更有气氛，但按钮和摘要必须仍然易扫读
- **MUST** 宫格入口不超过 8 个首屏重点项，其余收纳到二级区域
- **MUST** 装饰贴图、图标和彩色块只作为局部点缀
- **示例**：个人首页 · 主题工具首页 · 日常记录入口页

### Collection Detail / 收藏详情页
> 面向照片、物品、岛民档案或单个主题对象的详情查看与轻编辑页面。

**结构**：
- 对象头部（封面 / 图标 / 主信息）
- 标签与元信息
- 主内容区（描述、记录、关联内容）
- 底部或侧边轻操作区
- **MUST** 主体内容可以更柔和，但对象信息层级必须一眼读懂
- **MUST** 危险操作不和“收藏/编辑/归档”并列为同等主动作
- **MUST** related items 用简洁列表或小 tile，不用彩色卡片墙
- **示例**：照片详情 · 收藏物详情 · 岛民档案页

### Preference Center / 偏好中心
> 面向轻量设置、通知偏好和个人习惯配置页；强调 toggle row、分组标题和可恢复性。

**结构**：
- 页面头部
- 分组设置 section
- toggle row / input row / select row
- 保存反馈或即时生效提示
- **MUST** 低风险偏好默认即时生效，高风险设置再进入 dialog 确认
- **MUST** 每组设置不超过 5-7 项，过多时拆分二级页
- **MUST** 说明文案优先解释影响，不先讲实现机制
- **示例**：通知设置 · 个性化偏好 · 主题与显示配置

### Soft Workbench / 轻量工作台
> 面向轻陪伴型但仍有任务主线的工作台；保留分栏结构，同时降低压迫感。

**结构**：
- 左侧分组 / 列表
- 中央主工作区
- 右侧提醒 / 今日安排 / 辅助信息
- **MUST** 主舞台始终最重要，柔和感来自表面和文案，不来自削弱结构
- **MUST** 右侧区主要做提醒、帮助和次要操作，不抢主任务
- **MUST** 完成态与待办态要通过文案和结构共同表达，不只靠图标颜色
- **示例**：整理工作台 · 照片归档台 · 温和型任务工作区


4 套页面模板（Conversation Stage / Workbench Split / List Detail / Spec Viewer）覆盖小晴主要场景。选型决策见 frontmatter。

## 07. 响应式规则

> 稳定性：`stable`

### Mobile (< 640px)
- **MUST** 单列优先，主导航压缩或抽屉化
- **MUST** 会话列表 / 详情区优先改覆盖层
- **MUST** 底部输入与主动作保持稳定可达
- **MUST** 保持圆角和按压反馈，但减少彩色 tile 同屏数量，优先单列或 2 列入口
- **MUST** Dialog 与设置行优先全宽展示，避免有机外轮廓挤压内容

### Compact Desktop (640px - 1024px)
- **MUST** 保留双栏或紧凑三栏
- **MUST** 收紧侧栏宽度和区块间距
- **MUST** 次级信息区优先折叠而非压扁主内容

### Desktop (> 1024px)
- **MUST** 完整工作台布局，允许 sidebar + main + drawer 并存
- **MUST** 主区自然伸缩，只保留阅读舒适上限
- **MUST** toolbar / segmented 允许换行或堆叠
- **MUST** 宫格入口和信息列表可并存，但彩色区域占比仍应低于主阅读区
- **MUST** 辅助设置区可展开为侧栏，保持主内容仍然是页面视觉中心

### Large Desktop (> 1440px)
- **MUST** 内容居中但不继续放大组件
- **MUST** 左右留白服务阅读，不制造无意义空轨道
- **MUST** 辅助区展开后仍保留主区上下文可见性


4 档 breakpoint（sm 640 / md 1024 / lg 1440 / xl 1920）+ 4 个响应式带的具体行为。见 frontmatter bands。

## 08. 无障碍规范

> 稳定性：`stable`

### 键盘导航
- **MUST** 所有交互元素支持 Tab 键导航
- **MUST** focus-visible 清晰可见，不能只靠细微色差
- **MUST** Enter / Space / Esc 行为与控件语义一致

### 语义化 HTML
- **MUST** 优先使用 button / nav / header / main / article 等语义标签
- **MUST** 标题层级清晰，不跳级
- **MUST** 列表、表单、说明关系通过语义结构表达

### ARIA 约束
- **MUST** icon-only button 提供 aria-label 或 title
- **MUST** error 使用 aria-describedby 关联
- **MUST** expanded / current / disabled 等状态需要语义化标注

### 对比度与反馈
- **MUST** 玻璃感不能牺牲正文可读性
- **MUST** 状态不能只靠颜色表达
- **MUST** loading / error / empty 必须有可读文案
- **MUST** 暖米色、彩色 tile 和贴纸元素都必须为正文留出足够对比度
- **MUST** 装饰型 divider 和 themed cursor 缺失时应自动回退，不影响可用性

### 点击热区
- **MUST** 最小点击热区建议不小于 36×36
- **MUST** 高频操作优先 40×40 以上
- **MUST** 列表项和 icon button 都要保证可点击余量

### 硬指标
- 正文对比度 ≥ 4.5
- 大文本对比度 ≥ 3
- 触摸目标 ≥ 36×36

包含硬指标（WCAG AA 对比度、触摸目标 36×36）与行为指南两部分。见 frontmatter。

## 自检清单（必跑）

- [ ] 对比度：正文 ≥ 4.5，非文本 ≥ 3.0
- [ ] 键盘：Tab 顺序合理，Enter/Space/Esc 符合语义
- [ ] focus-visible 清晰可见，不靠色差
- [ ] 状态不仅靠颜色表达
- [ ] icon-only 按钮有 aria-label

## 09. 动效规则

> 稳定性：`stable`

### 时长 / Duration
- **MUST** 100ms 用于 hover / focus / press
- **MUST** 180-240ms 用于 selected、drawer、panel 切换
- **MUST** 避免超过 400ms 的高注意力动画

### 缓动 / Easing
- **MUST** ease-out 用于进入
- **MUST** ease-in 用于退出
- **MUST** ease-in-out 用于状态切换
- **MUST** linear 留给加载和进度反馈

### 动画类型
- **MUST** 优先 opacity、轻位移、轻阴影变化
- **MUST** 允许短距离 slide / scale / rotate
- **MUST** 避免大范围 glow、重 blur 扩散和弹跳感

### 原则
- **MUST** 动效服务于反馈和层级，不服务于炫技
- **MUST** 大部分反馈短、轻、可预测
- **MUST** 尊重 prefers-reduced-motion，保留状态语义但弱化位移

### 按压反馈 / Press Feedback
- **MUST** 优先短促下压、阴影变浅和 1-2px 位移，表达按压而非弹跳
- **MUST** tile、button、switch 的反馈可以更具触感，但时长仍控制在 350ms 内
- **MUST** accordion 展开优先柔和高度变化，不做夸张旋转和回弹


时长（100/180-240/≤400ms）、缓动（ease-out 进入 / ease-in 退出 / ease-in-out 切换）、原则（服务于反馈，不服务于炫技）。见 frontmatter groups。

## 10. 文案规范

> 稳定性：`stable`

### 语气和风格
- **MUST** 整体语气专业、简洁、友好
- **MUST** 不卖萌，不像营销页口播
- **MUST** 默认使用清楚、低噪音的表达
- **MUST** 整体语气温暖、轻松、清楚
- **MUST** 可以有少量生活化表达，但不装可爱、不装游戏 NPC
- **MUST** 先讲发生了什么，再讲下一步能做什么

### 按钮文案
- **MUST** 优先动词开头
- **MUST** 2 到 8 个字为宜
- **MUST** 危险操作直接说明后果，避免"确定"这类空词
- **MUST** 优先使用轻动作词，如“开始整理”“收进背包”“去看看”
- **MUST** 允许少量情境词，但不能牺牲动作清晰度
- **MUST** 危险操作仍要直接说明后果，不用软化词掩盖风险

### 错误信息
- **MUST** 说明失败原因
- **MUST** 给出可恢复动作
- **MUST** 避免只暴露技术码或抽象报错

### 空态文案
- **MUST** 说明这里是什么
- **MUST** 解释为什么现在为空
- **MUST** 明确下一步能做什么

### 标点与格式
- **MUST** 按钮和 badge 不使用句号
- **MUST** 完整句子使用中文标点
- **MUST** 避免感叹号泛滥，省略号统一使用 ...

### 数字与单位
- **MUST** 数字和单位之间保留空格，如 32 MB
- **MUST** 百分号紧贴数字，如 85%
- **MUST** 大数字使用千分位，便于快速扫读


覆盖语气、按钮、错误、空态、标点、数字六个维度。见 frontmatter groups。

---

## 11. 前端工程规范

本节定义前端编码的工程规范，与设计系统协同，确保设计 Token 到代码产出之间的一致性。

## CSS 方法论

- 所有组件样式**只使用 CSS 变量**（`var(--token-name)`），禁止硬编码十六进制色值、px 阴影或 rgba
- 组件 CSS class 遵循 BEM-lite 命名：`app-component`、`app-component--modifier`、`app-component__element`
- 禁止在组件内直接写 media query 处理主题切换；主题由 `:root` 与 `[data-theme=dark]` 上的变量切换实现

## 命名约定

- 文件名：kebab-case（`user-profile.ts`、`auth.guard.ts`）
- 组件类名：PascalCase（`UserProfileComponent`）
- CSS class：kebab-case with BEM-lite 限定词

## Bundle 预算

- 初始包（框架 + 核心路由）gzip 后 ≤ **200 KB**
- 懒加载 chunk 单个 gzip 后 ≤ **100 KB**
- 超出预算须在 PR 中说明原因并提供优化路线图

## 字体与资源加载

- 所有 web font 使用 `font-display: swap`，避免 FOIT（不可见文字闪烁）
- 图标使用 SVG sprite 或内联 SVG，禁止 icon-font（影响可访问性与渲染稳定性）

## Web Vitals 目标

| 指标 | 目标 |
|------|------|
| LCP（最大内容绘制） | ≤ 2.5 秒 |
| CLS（累积布局偏移） | ≤ 0.1 |
| INP（交互到下一帧绘制） | ≤ 200 ms |

## SSR 注意

Phase 6 不要求 SSR，但若后续接入需注意：CSS 变量应在 hydration 前完成注水；dark mode 建议用 `data-theme` 属性而非媒体查询，以便服务端读取用户偏好并在 HTML 上预设；避免在 SSR 阶段写依赖 `document` 的 token 初始化逻辑。

## 动物岛 · Web 接入

面向轻松、温暖、自然系产品体验的风格模板。
以小晴 baseline 为骨架，吸收 Animal Island 的圆润、按压感和有机装饰语言，
同时保留可访问性、原生语义和组件 contract 的稳定约束。


[打开主题样张](../../index.html?templateId=animal-island) · [图标索引](../../icons/manifest.json)

### 主题用色

| 语义变量 | 浅色 | 深色 |
| --- | --- | --- |
| --sys-color-brand-primary | #19c8b9 | #53c7b5 |
| --sys-color-brand-primary-soft | #d8f3ee | #0c6861 |
| --sys-surface-page | #f8f8f0 | #3d2e22 |
| --sys-surface-raised | #f8f8f0 | #5a4632 |
| --sys-text-default | #725d42 | #f1eadc |
| --sys-text-muted | #826f57 | #d2c1a4 |
| --sys-text-on-brand | #454543 | #454543 |

按顺序加载 `animal-island-tokens.css` 和 `animal-island-tokens-density.css`。在 html 指定 `data-theme="light"` 或 `dark`，用 `data-density` 切换 compact、cozy、comfortable。一个页面只加载一套主题。

### Web 组件接入

- 组件读取 `--comp-*` 和 `--state-*`，页面使用 `--sys-*`，间距取 `--ref-space-*`。通过 hydrateCompTokens() 同步形态到 body，切换主题后再次执行。

- 基础图标按 `data-comp-icon-style` 选择 outline、hand-drawn 或 filled。带文字时标记 aria-hidden，独立图标按钮给出可访问名称。彩色图标保留绘制比例。

### 对比度抽查

按导出值计算两种模式。标记待调整的组合应先换用可读的文字或焦点色，再用于对应场景。

| 组合 | 浅色 | 深色 | 下限 |
| --- | ---: | ---: | ---: |
| 正文 / 页面 | 5.86 | 10.88 | 4.5 |
| 辅助文字 / 页面 | 4.51 | 7.38 | 4.5 |
| 品牌文字 / 主色 | 4.58 | 4.67 | 4.5 |
| 焦点 / 页面 | 3.05 | 8.41 | 3 |
| 链接 / 页面 | 4.56 | 7.96 | 4.5 |
| 正文 / 面板 | 5.86 | 7.44 | 4.5 |

### 原模板对比度修订记录

| 模式 | 语义变量 | 原色 | 导出色 | 原对比度 | 新对比度 |
|---|---|---|---|---:|---:|
| light | --sys-text-on-brand | #f8f8f0 | #454543 | 1.967 | 4.578 |
| light | --sys-border-focus | #f5c31c | #ae8a14 | 1.549 | 3.053 |
| light | --sys-text-link | #0e897f | #0d7f76 | 4.013 | 4.561 |
| dark | --sys-text-on-brand | #f8f8f0 | #454543 | 1.928 | 4.669 |

## 验收清单

### 设计原则

- [ ] cards 数组有且仅有 3-4 条核心原则。统计 cards 数组长度：3 ≤ n ≤ 4
- [ ] do / dont 各至少 3 条，且均有 title + description。检查 do 和 dont 数组每项是否包含 title 和 description 字段
- [ ] do / dont 内容互不重复，且与 cards 的原则对应。对照 cards 的四条原则，逐一确认 do/dont 中有对应行为示例
- [ ] 原则文本不含空泛口号（如'用户至上'），每条有具体行为边界。grep cards description 是否包含具体约束词（'只用于''不得''优先'等）
- [ ] 若有 decisionTrees，每棵树 branches 长度 ≥ 2。如存在 decisionTrees 字段，检查每个 branches 数组长度

### Token 系统

- [ ] ref 层包含 color / fontSize / spacing / radius / shadow / duration / easing 全部子键。遍历 ref 的顶层键是否包含上述 7 个必需维度
- [ ] sys 层 color 下有 brand / neutral / success / warning / danger / info 六个语义组。检查 sys.color 的子键集合
- [ ] sys 层每个色值均有 light 和 dark 两套（SysThemePair）。遍历 sys.color 所有叶节点，检查是否含 light 字段
- [ ] comp 层至少有 button / input / card / dialog 四个组件的 token 映射。检查 comp 对象是否包含上述四个键
- [ ] state 层包含 hover / pressed / focus / selected / disabled 五个状态键。检查 state 对象的顶层键
- [ ] rules 列表 ≥ 6 条。统计 rules 数组长度
- [ ] 所有 sys 别名引用格式为 {ref.*} 或 {sys.*}，不含裸 hex 值。grep sys 层的所有字符串值，确认符合 {ref.*} 或 {sys.*} 模式

### 交互状态矩阵

- [ ] matrix 恰好包含 10 个状态（default/hover/pressed/focus-visible/selected/current/open/disabled/loading/error）。统计 matrix 数组长度，对比预期 name 列表
- [ ] 每个 StateRow 均有 tokenRef 字段且格式为 {sys.*} 或 {state.*}。遍历 matrix，检查每行 tokenRef 是否符合别名格式
- [ ] rules ≥ 4 条，且包含 hover/selected 对比度的约束。grep rules 是否含 hover 和 selected 关键词
- [ ] focusManagement ≥ 4 条，覆盖路由切换、dialog 开/关、drawer 场景。统计 focusManagement 数组长度，关键词检查
- [ ] selected 与 current 的区别在 rules 中有明确说明。grep rules 是否同时含 'selected' 和 'current' 关键词

### 组件规范

- [ ] 包含 button / input / card / dialog / select / nav / table / banner 八个核心组件。检查 04-components 对象的顶层键集合
- [ ] 每个组件均有 slots / props / codeTemplate 字段。遍历所有组件，检查是否包含 slots、props、codeTemplate
- [ ] 每个组件的 must 和 never 各 ≥ 3 条。遍历组件，统计 must 和 never 数组长度
- [ ] 每个组件的 states 列表至少包含 default / hover / focus-visible / disabled。遍历组件 states 字符串，检查四个必需状态是否出现
- [ ] codeTemplate 不为空字符串。grep codeTemplate 字段值长度 > 0
- [ ] a11y 列表存在且 ≥ 2 条。检查 a11y 数组长度

### 表单规范

- [ ] labelPlacement.default 为 top / left / floating 之一，且有 rationale。检查 labelPlacement.default 枚举值，rationale 非空
- [ ] validation.timing 包含 blur 和 submit。检查 validation.timing 数组是否含 blur 和 submit
- [ ] errorSeverity 有 field-inline / section-banner / page-full 三级，各含 when + visual。检查 errorSeverity 数组 level 集合
- [ ] must 和 never 各 ≥ 4 条。统计 must / never 数组长度
- [ ] forms 预设 ≥ 3 套（simple-login / multi-field-registration / grouped-settings）。统计 forms 数组长度，检查 id 字段
- [ ] codeTemplate 包含完整表单骨架（fieldset / submit 关键词）。grep codeTemplate 是否含 fieldset 或 form 标签

### 核心模式

- [ ] patterns 数组 ≥ 6 条（nav-rail / segmented / page-header / list-item / composer / empty-loading-error）。统计 patterns 数组长度
- [ ] 每个 pattern 有 id / name / summary / structure / content / states 六个字段。遍历 patterns，检查必需字段
- [ ] 每个 pattern 的 structure 和 states 列表均 ≥ 2 条。遍历 patterns，统计 structure 和 states 数组长度
- [ ] patterns 的 id 全局唯一。提取所有 id，检查 Set.size === 数组长度
- [ ] 无重复语义的模式（不同 id 不应描述同一布局职责）。对比各 summary 的语义，确认互补而非重复

### 页面模板

- [ ] templates 数组 ≥ 4 套。统计 templates 数组长度
- [ ] 每个模板均有 gridSpec 字段。遍历 templates，检查 gridSpec 是否存在
- [ ] 所有使用 aside 的模板均设置了 asideCollapseBelow。遍历 templates，检查含 asideWidth 的模板是否也有 asideCollapseBelow
- [ ] mainMinWidth 统一为 640px。检查所有 gridSpec.mainMinWidth 值
- [ ] 每个模板有 ≥ 2 条 notes。统计每个模板 notes 数组长度

### 响应式规则

- [ ] bands 数组覆盖 Mobile / Compact Desktop / Desktop / Large Desktop 四档。统计 bands 数组长度并检查 title 字段
- [ ] i18n.textExpansion 包含 zh / en / ja / de 四语言。检查 textExpansion 对象键集合
- [ ] i18n.rtl.enabled 为 true，且 strategy 说明使用 logical properties。检查 rtl.enabled 和 rtl.strategy 内容
- [ ] i18n.formats 包含 dateToken / numberGrouping / currencyPlacement。检查 formats 对象键集合
- [ ] Mobile band 的 rules 包含单列优先或导航收起策略。grep Mobile band 的 rules 是否含'单列'或'抽屉'

### 无障碍规范

- [ ] hardChecks 包含 contrastNormalText: 4.5 / contrastLargeText: 3.0 / touchTargetMin: 36。检查 hardChecks 的三个数值
- [ ] focusManagement ≥ 5 条，覆盖路由切换、dialog trap、关闭后回焦。统计 focusManagement 数组长度，关键词检查
- [ ] reduceMotion ≥ 6 条，每条均有 original 和 fallback。统计 reduceMotion 数组长度，检查每项字段
- [ ] skipLink.enabled 为 true，target 为 '#main'。检查 skipLink 对象字段
- [ ] groups 包含键盘导航、语义化 HTML、ARIA、对比度、点击热区五个维度。检查 groups 的 title 集合

### 动效规则

- [ ] groups 覆盖时长 / 缓动 / 动画类型 / 原则四个维度。检查 groups title 集合
- [ ] reduceMotionFallback ≥ 6 条，每条均有 original 和 fallback。统计 reduceMotionFallback 数组长度
- [ ] reduceMotionFallback 的 original 使用 duration.* 或 easing.* token 命名。grep original 字段是否含 duration 或 easing 关键词
- [ ] fallback 方案均为可实现的 CSS 属性描述（不含主观词）。grep fallback 字段，检查是否含 opacity / transform / display 等 CSS 关键词
- [ ] 时长规则中 hover ≤ 160ms、drawer ≤ 320ms 等关键阈值有明确说明。grep groups items 是否含具体毫秒数

### 文案规范

- [ ] errorSeverity 恰好有 field-inline / section-banner / toast / page-full 四行。统计 errorSeverity 数组长度，检查 level 集合
- [ ] 每行 errorSeverity 均有 when 和 copyPattern。遍历 errorSeverity，检查字段存在性
- [ ] groups 涵盖语气、按钮、错误、空态、标点、数字六个维度。检查 groups title 集合（≥ 6 组）
- [ ] 按钮文案规则包含动词优先与字数限制。grep 按钮 group 的 items 是否含'动词'和字数约束
- [ ] 错误信息规则包含原因说明和恢复路径两要素。grep 错误 group 的 items 是否含'原因'和'恢复'

### 前端工程约束

- [ ] cssMethod 为 'css-vars-only'。检查 cssMethod 字段值
- [ ] bundleBudget.initialGzipKB ≤ 200，chunkGzipKB ≤ 100。检查 bundleBudget 数值
- [ ] webVitals 包含 lcp ≤ 2.5 / cls ≤ 0.1 / inp ≤ 200。检查 webVitals 三个字段的数值
- [ ] naming 定义 classNamePattern / componentName / fileName 三种命名。检查 naming 对象键集合
- [ ] ssrNote 非空且提及 CSS 变量注水顺序。grep ssrNote 是否含 hydration 或 data-theme 关键词
- [ ] fontLoading 为 'font-display-swap'。检查 fontLoading 字段值

## 附录：Token 速查表

> 完整值见同目录下的 `animal-island-tokens.css`。

### Color（brand-500 / neutral-500 / feedback-500）
- brand-500: `#19c8b9`
- neutral-500: `#9f927d`
- success-500: `#6fba2c`
- warning-500: `#f5c31c`
- danger-500: `#e05a5a`
- info-500: `#4a93d3`

### Typography
- body: 15px / 1.6
- title: 20px / 1.4
- caption: 12px

### Spacing
- 基数：4px
- 阶梯：0 / 4 / 8 / 12 / 16 / 24 / 32 / 40 / 48px

### Radius
- xs/sm/md/lg/xl/pill: 8/12/18/22/24/999px
