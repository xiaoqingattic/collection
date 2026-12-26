# xiaoqing-attic · 设计规范 (design.md)

> 生成时间：2026-12-26T01:17:27.254Z
> 基于模板：xiaoqing-attic v2
> StyleBrief：暖纸阁楼 / 个人与开发者 / 站点 / comfortable
> 稳定性：stable

## ✅ 给 AI / Cursor 的使用指令

在修改或新建任何 UI 组件之前，**必须先完整阅读本文件**，并遵守以下规则：

1. **所有 token（颜色 / 字号 / 间距 / 圆角等）必须使用配套 tokens.css 中的 CSS 变量**，禁止硬编码。
2. 遇到 `MUST` 开头的规则：无条件遵守。
3. 遇到 `NEVER` 开头的规则：严禁违反，没有例外。
4. 修改 UI 前先 `grep` 配套 `xiaoqing-attic-tokens.css` 确认变量名，避免造成 token 污染。
5. 若需新增组件规范，必须先在设计 Studio 中迭代，再同步到本文件，**不得在代码中自造规则**。

## 资产与写作规则

- **图标体系**：xiaoqing-ui / outline 1.5 / hand-drawn 2.2 / filled 0 / 尺寸锚点 16 · 20 · 28
- **图标说明**：基础图标跟随文字色，网站和标识沿用 SVG 原色。索引见 ../../icons/manifest.json。
- **图像比例**：16:9 · 4:3 · 1:1
- **图像圆角**：图片圆角跟随容器，不另起一套视觉语言。
- **图像阴影**：媒体内容阴影弱于容器阴影，避免抢走信息层级。
- **文案语气**：formal
- **按钮文案**：用动词说清动作，例如“打开网站”“复制代码”“应用主题”。
- **错误文案**：写明失败原因和恢复方式，保留用户输入。

## 目录

- 01. 设计原则 *（已定制）* · `stable`
- 02. Token 系统 *（已定制）* · `stable`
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

> *此板块已基于项目 StyleBrief 定制。*
> 稳定性：`stable`

### 核心理念
- **暖纸手帐阁楼**：忠实按「小晴的阁楼」真实页面规范设计：1120px 宽松版心、暖光宣纸（#FFFBF1）与双层麻纸点纹、通栏底线纯文字导航、左文右画阁楼实绘首屏，以及暖宣纸/浅豆绿/暖杏桃无四面框暖色块与纸胶带。
- **展陈优先**：主题氛围与组件零件在同一画布里呈现，切换主题即切换整套界面语言。
- **易读可及**：艺术色彩负责氛围与情绪，正文、操作和焦点严格满足明暗双模式对比度。
- **连贯一致**：字体、圆角、边框、密度与组件形态全部受规范驱动，切换不丢层级。

### ✅ MUST（Do）
- **MUST 整页按阁楼手帐规范构建**：顶栏为通栏细底线 + 纯文字宽字距导航（无实色方块/胶囊框），首屏开放式直排配阁楼实绘插画，卡片采用无四面硬框暖色块加顶置纸胶带，语义色用松针绿/旧黄铜/书脊暖红/青花瓷蓝手帐颜料，默认 comfortable 宽松密度。
- **MUST 让图标与文字互相补充**：导航图标跟随文字色；单独出现的图标按钮必须提供可读名称。
- **MUST 给作品与组件留出呼吸感**：卡片内保持充裕留白和轻盈悬停反馈，避免密集边框堆砌。
- **MUST 让状态清晰可辨**：选中态同时用色块、底线或对勾表达，错误提示写明原因与恢复方式。

### ❌ NEVER（Don't）
- **NEVER 用冷白卡片加四周硬边框或现代大毛玻璃盒**：阁楼坚持暖宣纸直排与无四面边框暖色块，避免冰冷纯白方框。
- **NEVER 给顶栏纯文字菜单叠加深色实心背景块**：阁楼一级菜单选中态只用松墨绿文字与细底线，保持纸面通透可读。
- **NEVER 混入冷荧光辅色**：语义色必须使用松针绿、旧黄铜、书脊暖红、青花瓷蓝等暖系手帐颜料。

### 暖纸阁楼的使用边界

忠实按「小晴的阁楼」真实页面规范设计：1120px 宽松版心、暖光宣纸（#FFFBF1）与双层麻纸点纹、通栏底线纯文字导航、左文右画阁楼实绘首屏，以及暖宣纸/浅豆绿/暖杏桃无四面框暖色块与纸胶带。 当装饰影响阅读时，先减弱光晕和纹样，再复查文字与底色对比。

## 02. Token 系统

> *此板块已基于项目 StyleBrief 定制。*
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
- Radius 6 档 + pill + bubble；组件映射为 button→pill, input→md, card→lg, dialog→xl
- 禁止自造非阶梯值

## 03. 交互状态矩阵

> 稳定性：`stable`

| 状态 | 触发 | 视觉 | 适用组件 |
|------|------|------|----------|
| `default` | 初始静止状态 | 基础样式，无额外强调 | 所有可交互组件 |
| `hover` | 鼠标悬停 | 轻背景、轻边框或轻上浮（translate-y: -1px） | 按钮、列表、导航 |
| `pressed` | 按下 | 背景略深、回落，不改变骨架 | 按钮、可点击列表项 |
| `focus-visible` | 键盘焦点 | 清晰 focus ring（2px 宽，外偏移 2px），不覆盖主语义 | 输入、按钮、导航 |
| `selected` | 集合中已选中 | 主色边框或品牌胶囊面 | tabs、segmented、list item |
| `current` | 当前主路由位置 | 当前栏目用轻品牌面或文字底线 | 一级导航（限一处） |
| `open` | 展开或显式打开 | 保持标题稳定，仅通过 disclosure 图标 / 展示区变化表达 | drawer、accordion、popover |
| `disabled` | 不可交互 | 专用中性底与辅助文字，停用 hover / pressed，不对整体降透明度 | 按钮、输入、切换 |
| `loading` | 等待中 | 保持尺寸稳定，显示占位或 spinner | 按钮、列表、面板 |
| `error` | 异常状态 | 错误色边框与明确说明文案 | 输入、notice、表单 |
| `indeterminate` | 部分子项已选 | 实心底配横杠 | checkbox |
| `readonly` | 只读 | 保留文字与选取能力并标明只读 | input 与 textarea |
| `empty` | 尚无内容 | 中性文字说明原因并给出入口 | 列表与表格 |
| `success` | 完成操作 | 对勾与结果文案 | 反馈与进度 |
| `warning` | 需要留意 | 警示图标与处理时间 | 提示条 |

- **MUST** 禁用优先于按下和悬停。已选保留勾选或底线。错误保留内边线，键盘焦点独立绘制在外侧。
- **MUST** 状态提示与徽标按语义成对使用 comp.feedback 的前景与同名 Soft 底。实心危险按钮单独使用 destructiveText。
- **MUST** hover 视觉强度不得高于 selected
- **MUST** selected 是集合语义（"已选中"），current 是路由语义（"当前所在"），不得互换
- **MUST** focus-visible 必须显式存在；不能仅靠细微色差
- **MUST** loading / disabled 不允许改变布局尺寸

状态共 10 种：`default / hover / pressed / focus-visible / selected / current / open / disabled / loading / error`。见 frontmatter matrix。

## 关键区分

- **selected vs current**：selected 是集合语义（tabs、列表）；current 是路由语义（一级导航）。**不得互换**
- **hover vs selected**：hover 视觉强度必须弱于 selected，否则用户会把 hover 误认为已选中
- **focus-visible 必须存在**：焦点环宽度与外偏移分别取 `state.focus.ringWidth` 和 `ringOffset`

## 04. 组件规范

> 稳定性：`stable`

### button
> 用于提交、确认和启动动作；不承担状态展示和导航职责

- **variants**: `primary` · `secondary` · `ghost` · `destructive`
- **sizes**: `xs` · `sm` · `md`
- **用色** `comp.button.primaryBg / primaryText`
- **交互** 主操作依次取 primaryBg、primaryBgHover、primaryBgPressed，危险操作用 destructive 系列。次操作用 secondary 系列，文字按钮用链接色。加载时锁定重复点击。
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

- ❌ **NEVER** 同一屏出现 ≥ 2 个 primary
- ❌ **NEVER** ghost 承载确认类操作（视觉权重不足）
- ❌ **NEVER** 在 link 内嵌套 button
- ❌ **NEVER** 用按钮表达状态（请用 badge）

**A11y**：
- focus-visible 清晰可见（使用 state.focus.ringWidth）
- 最小触摸目标 36×36

```html
<button
  type="submit"
  class="app-button app-button--primary"
  data-rule-id="components.button.primary"
>
  保存变更
</button>
```

### input
> 用于输入文本、搜索与参数配置；错误和说明信息必须近邻呈现

- **variants**: `text` · `textarea` · `search`
- **sizes**: `sm` · `md`
- **用色** `comp.input.bg / border / borderFocus / placeholder / invalid`
- **交互** 悬停强调边线，聚焦显示外环，出错保留说明。只读使用下沉底色且允许复制，禁用跳过 Tab。
- **shape**: `radius-md`
- **states**: `default` · `hover` · `focus-visible` · `disabled` · `error` · `readonly`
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

- ❌ **NEVER** placeholder 代替 label
- ❌ **NEVER** 错误只靠边框颜色表达（无文字说明）
- ❌ **NEVER** 输入区高度随内容跳动

**A11y**：
- focus ring 不依赖细微色差
- 必填标记不能只用颜色

```html
<div class="app-field" data-rule-id="components.input.text">
  <label for="email" class="app-field__label">邮箱 <span aria-hidden="true">*</span></label>
  <input
    id="email"
    type="email"
    required
    aria-required="true"
    aria-describedby="email-helper"
    class="app-input"
  />
  <p id="email-helper" class="app-field__helper">用于登录与通知，不会对外展示</p>
</div>
```

### select
> 从预定义选项中选择；复杂筛选用 filter chip 或 menu

- **variants**: `default` · `searchable`
- **sizes**: `sm` · `md`
- **用色** `comp.input.bg / border / invalid`
- **交互** 点击或键盘展开原生选项，方向键移动，确认后更新字段。错误时保留当前值和修正说明。
- **shape**: `radius-md`
- **states**: `default` · `hover` · `focus-visible` · `open` · `disabled` · `error`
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
> 承载内容层级，不负责页面主语义；重点是 surface、边界和密度的一致性

- **variants**: `surface` · `subtle` · `soft` · `overlay`
- **sizes**: `padding-none` · `padding-sm` · `padding-md` · `padding-lg`
- **用色** `comp.card.bg / border / shadow`
- **交互** 静态内容保持原位，仅可操作卡片悬停提亮或轻移，焦点环包围整卡。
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

- ❌ **NEVER** card 嵌套 card（避免"厚重卡片墙"）
- ❌ **NEVER** 通过叠加实色背景制造层级（请用透明度 + 边框）
- ❌ **NEVER** blur 牺牲对比度换取质感

```html
<article class="app-card app-card--surface" data-rule-id="components.card.surface">
  <header class="app-card__header">
    <h3 class="app-card__title">本周指标</h3>
    <span class="app-card__meta">周一 00:00 更新</span>
  </header>
  <div class="app-card__body">
    <!-- 主内容 -->
  </div>
</article>
```

### dialog
> 打断主流程的关键操作确认；不用于辅助信息展示

- **variants**: `modal` · `confirmation`
- **sizes**: `sm` · `md` · `lg`
- **用色** `comp.dialog.bg / shadow + sys.surface.overlay`
- **交互** 打开后限制焦点在框内，优先聚焦取消。Esc 放弃操作，关闭后焦点回到触发器。
- **shape**: `radius-xl`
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

- ❌ **NEVER** dialog 套 dialog
- ❌ **NEVER** dialog 承载长表单（请用 drawer 或独立页）
- ❌ **NEVER** "确定 / 取消"这种空词按钮

```html
<div
  role="dialog"
  aria-modal="true"
  aria-labelledby="delete-title"
  aria-describedby="delete-desc"
  data-rule-id="components.dialog.confirmation"
>
  <h2 id="delete-title">删除"产品路线图 2026"？</h2>
  <p id="delete-desc">此操作不可撤销，关联的 12 条评论将一并删除。</p>
  <footer>
    <button type="button" class="app-button app-button--ghost">保留草稿</button>
    <button type="button" class="app-button app-button--destructive">确认删除</button>
  </footer>
</div>
```

### table
> 结构化数据展示；复杂筛选请抽出到顶部工具栏

- **variants**: `plain` · `striped` · `compact`
- **sizes**: `sm` · `md`
- **用色** `comp.collection.divider / selected`
- **交互** 行悬停用 hover.surface，选中行保留勾和浅底，列头用箭头说明排序方向。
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
- **用色** `state.selected.bg / text + comp.collection.indicator`
- **交互** 悬停用 hover.surface，按下用 pressed.surface。选择后保留底线、粗体或勾，切换集合时保留键盘焦点。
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
- ✅ **MUST** 当前栏目用轻品牌面或文字底线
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
- **用色** `comp.feedback.{success,warning,danger,info} + 同名 Soft`
- **交互** 中性说明用 info，完成用 success，需注意用 warning，失败用 danger。短消息不抢焦点，需处理的提示保留到关闭。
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
- **用色** `sys.text.default / muted`
- **交互** 中性说明配一个主操作，筛选为空时提供清空条件。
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
- **用色** `comp.progress.fill / track`
- **交互** 请求期间标注 aria-busy，用静态骨架保留内容尺寸。未知时长配旋转图标和加载说明，减少动态时停止旋转。
- **shape**: `inherit`
- **states**: `default` · `loading`

- ✅ **MUST** 保持容器尺寸不跳动
- ✅ **MUST** 使用 aria-busy 标记
- ✅ **MUST** 超过 3 秒应显示进度或安慰文案

- ❌ **NEVER** 加载中隐藏内容区（造成空白闪烁）
- ❌ **NEVER** 使用大范围转圈动画（请用轻 skeleton）

### badge
> 表达状态、分类和来源；不伪装成按钮或选中态控件

- **variants**: `neutral` · `info` · `success` · `warning` · `danger`
- **sizes**: `sm` · `md`
- **用色** `comp.feedback.{success,warning,danger,info} + 同名 Soft`
- **交互** 状态文字配同色圆点。描边型使用 raised 底，贴纸型用同名 Soft 底。静态徽标不参与键盘导航。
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
- **用色** `state.selected.bg / text + comp.collection.indicator`
- **交互** 按下切换 aria-pressed，用背景和勾号标识已选，取消后恢复普通边线，保持焦点。
- **shape**: `radius-pill`
- **states**: `default` · `hover` · `selected` · `focus-visible` · `disabled` · `pressed`

- ✅ **MUST** 使用 role="tablist" / role="tab" 或同等语义
- ✅ **MUST** aria-selected 标记当前筛选
- ✅ **MUST** 带计数时使用 tabular nums

- ❌ **NEVER** chip 当按钮用（触发不可逆动作）
- ❌ **NEVER** 数量过大显示完整数字（请用 99+）

### textarea
> 长文本输入；适合备注、说明和多段内容，不承担结构化表单布局

- **variants**: `default` · `autosize`
- **sizes**: `md` · `lg`
- **用色** `comp.input.bg / border / invalid`
- **交互** 与单行输入共用边线。允许纵向扩展，保留换行，限长时同步字数，出错不清空内容。
- **shape**: `radius-md`
- **states**: `default` · `hover` · `focus-visible` · `disabled` · `error` · `readonly`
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
- **用色** `comp.choice.checked / mark / track`
- **交互** 点击标签或按空格勾选。部分子项选中时，父项以实底横杠显示半选，禁用子项不参与全选。
- **shape**: `radius-sm`
- **states**: `default` · `hover` · `selected` · `focus-visible` · `disabled` · `indeterminate`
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
- **用色** `comp.choice.checked / mark / track`
- **交互** 同组共用名称，Tab 进入当前项，方向键切换唯一选项，以实底圆点标识。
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
> 立即生效的二元状态切换；适合轻量偏好设置

- **variants**: `default`
- **sizes**: `sm` · `md`
- **用色** `comp.choice.checked / mark / track`
- **交互** 点击标签或按空格立即切换，滑块左右位置和文字同时说明开关状态。关闭用 track，开启用 checked。
- **shape**: `radius-pill`
- **states**: `default` · `hover` · `selected` · `focus-visible` · `disabled`
- **slots**: `label*` · `helper`

| prop | type | required | description |
|------|------|----------|-------------|
| `checked` | `boolean` | yes |  |
| `loading` | `boolean` | no |  |

- ✅ **MUST** 适用于可即时回滚的轻量设置
- ✅ **MUST** 开关状态与说明文案同步更新

- ❌ **NEVER** 危险操作或不可逆操作使用 switch
- ❌ **NEVER** 无说明就让用户猜开启后影响

**A11y**：
- 使用 role="switch" 并同步 aria-checked

```html
<app-switch
  label="自动刷新日志"
  helper="开启后每 10 秒拉取一次最新状态"
></app-switch>
```

### toast
> 轻量结果反馈；适合保存成功、同步完成、轻量失败提醒

- **variants**: `info` · `success` · `warning` · `danger`
- **sizes**: `sm` · `md`
- **用色** `comp.feedback.{success,warning,danger,info} + 同名 Soft`
- **交互** 消息出现时不移动焦点。成功短暂显示，需持续处理的错误同时在原处保留说明和重试入口。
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
- **用色** `comp.progress.fill / track`
- **交互** 已知进度同步数值与填充长度。未知进度去掉 value，完成后显示结果。
- **shape**: `radius-pill`
- **states**: `default` · `loading` · `success` · `error`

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
- **用色** `comp.card.bg / border / shadow`
- **交互** 按内容组织标题与正文，静态区保持原位。可折叠标题显示展开方向，交互遵循 accordion。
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
- **用色** `comp.dialog.bg / shadow + sys.surface.overlay`
- **交互** 从右侧展开，窄屏限制在视口内。聚焦关闭按钮，Esc 收起并返回原处。模态抽屉锁定背景滚动。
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
- **用色** `comp.popover.bg / text / shadow`
- **交互** 悬停或键盘聚焦时显示，Esc 关闭。用 aria-describedby 关联触发点，不接收焦点。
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
- **用色** `state.selected.bg / text + comp.collection.indicator`
- **交互** 选中项保留底线，左右键循环切换关联面板，Home / End 跳到两端。Tab 只停在当前项。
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
- **用色** `state.selected.bg / text + comp.collection.indicator`
- **交互** 悬停提亮，选中保持底线与浅底，右侧辅助信息保持可读。可操作项使用原生链接或按钮。
- **shape**: `radius-lg`
- **states**: `default` · `hover` · `selected` · `loading` · `empty` · `focus-visible` · `disabled`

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
- **用色** `comp.feedback.danger / dangerSoft`
- **交互** 保留输入并说明恢复路径，重试期间禁止再次提交。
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
- **用色** `comp.feedback.info / infoSoft 等语义色对`
- **交互** 图片缺失时使用姓名首字。可用信息、警示、成功的成对前景与浅底区分成员，旁边显示全名。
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
- **用色** `comp.popover.bg / text / shadow`
- **交互** 打开聚焦首项，↑ ↓ 移动，Home / End 跳到首尾，Esc 返回触发器。危险项使用 danger 配色。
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
- **用色** `state.selected.bg / text + comp.collection.indicator`
- **交互** 仅当前页设置 aria-current，保留底线和页码。到达首尾时禁用对应方向键，焦点移回当前页。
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
- **用色** `comp.choice.checked / mark + comp.collection.selected`
- **交互** 方向键按日或周移动，PageUp / PageDown 翻月，按住 Shift 翻年。选中日实底反色，范围用浅底。Esc 取消。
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
> 原地展开补充内容，标题始终可见

- **variants**: `single` · `multiple`
- **用色** `comp.collection.divider / sys.text.default`
- **交互** 展开时旋转指示箭头，Enter 或空格切换，不移动标题焦点。
- **states**: `default` · `hover` · `focus-visible` · `open`
- **slots**: `summary*` · `content*`

| prop | type | required | description |
|------|------|----------|-------------|
| `open` | `boolean` | no | 展开状态 |

- ✅ **MUST** 使用原生 details 和 summary 或带 aria-expanded 的按钮

- ❌ **NEVER** 只允许点箭头打开

### slider
> 在有界区间内调整数值

- **variants**: `continuous` · `stepped`
- **用色** `comp.progress.fill / track`
- **交互** 拖动或方向键逐步调整，Home / End 移动到边界。滑块旁同步显示数值，焦点环不被轨道裁切。
- **states**: `default` · `hover` · `pressed` · `focus-visible` · `disabled`
- **slots**: `label*` · `output`

| prop | type | required | description |
|------|------|----------|-------------|
| `min` | `number` | no |  |
| `max` | `number` | no |  |
| `step` | `number` | no |  |
| `value` | `number` | no |  |

- ✅ **MUST** 同步可读数值和单位，支持键盘方向键

- ❌ **NEVER** 用滑块代替进度条

### icon
> 与动词或状态配对的图形

- **variants**: `outline` · `hand-drawn` · `filled`
- **用色** `sys.text.default / comp.feedback`
- **交互** 默认跟随文字，语义图标跟随同类标签前景。交互焦点由宿主按钮承担。
- **states**: `default`
- **slots**: `glyph*`

| prop | type | required | description |
|------|------|----------|-------------|
| `name` | `string` | yes |  |
| `size` | `string` | no |  |

- ✅ **MUST** 有文字时隐藏装饰图标，独立操作由按钮提供名称

- ❌ **NEVER** 依靠颜色传递唯一含义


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

- ❌ **NEVER** 不用颜色作为唯一错误信号（需同时配合 icon 或文字）
- ❌ **NEVER** 不在 placeholder 中放校验规则（放在 helperText 或 label）
- ❌ **NEVER** 不在提交过程中清空已有输入
- ❌ **NEVER** 不把 section-banner 级错误降级为仅 inline 展示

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
- focus ring 样式：`var(--state-focus-ring-width)` 和 `var(--state-focus-ring)`，实线或虚线由主题决定，不得省略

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


4 套页面模板（Conversation Stage / Workbench Split / List Detail / Spec Viewer）覆盖小晴主要场景。选型决策见 frontmatter。

## 07. 响应式规则

> 稳定性：`stable`

### Mobile (< 640px)
- **MUST** 单列优先，主导航压缩或抽屉化
- **MUST** 会话列表 / 详情区优先改覆盖层
- **MUST** 底部输入与主动作保持稳定可达

### Compact Desktop (640px - 1024px)
- **MUST** 保留双栏或紧凑三栏
- **MUST** 收紧侧栏宽度和区块间距
- **MUST** 次级信息区优先折叠而非压扁主内容

### Desktop (> 1024px)
- **MUST** 完整工作台布局，允许 sidebar + main + drawer 并存
- **MUST** 主区自然伸缩，只保留阅读舒适上限
- **MUST** toolbar / segmented 允许换行或堆叠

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


时长（100/180-240/≤400ms）、缓动（ease-out 进入 / ease-in 退出 / ease-in-out 切换）、原则（服务于反馈，不服务于炫技）。见 frontmatter groups。

## 10. 文案规范

> 稳定性：`stable`

### 语气和风格
- **MUST** 整体语气专业、简洁、友好
- **MUST** 不卖萌，不像营销页口播
- **MUST** 默认使用清楚、低噪音的表达

### 按钮文案
- **MUST** 优先动词开头
- **MUST** 2 到 8 个字为宜
- **MUST** 危险操作直接说明后果，避免"确定"这类空词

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

## 暖纸阁楼 · Web 接入

暖纸阁楼 · 小晴的阁楼手帐界面：通栏底线纯文字导航、左文右画阁楼实绘、无边框暖色块与纸胶带卡片

[打开主题样张](../../index.html?templateId=xiaoqing-attic) · [图标索引](../../icons/manifest.json)

### 主题用色

| 语义变量 | 浅色 | 深色 |
| --- | --- | --- |
| --sys-color-brand-primary | #365b4b | #92b49e |
| --sys-color-brand-primary-soft | #e9eede | #22332A |
| --sys-surface-page | #fffbf1 | #1D1712 |
| --sys-surface-raised | #FFF9ED | #2A221B |
| --sys-text-default | #493627 | #fffbf1 |
| --sys-text-muted | #766452 | #c8c3b9 |
| --sys-text-on-brand | #FFFBED | #1D1712 |

按顺序加载 `xiaoqing-attic-tokens.css` 和 `xiaoqing-attic-tokens-density.css`。在 html 指定 `data-theme="light"` 或 `dark`，用 `data-density` 切换 compact、cozy、comfortable。一个页面只加载一套主题。

### Web 组件接入

- 组件读取 `--comp-*` 和 `--state-*`，页面使用 `--sys-*`，间距取 `--ref-space-*`。通过 hydrateCompTokens() 同步形态到 body，切换主题后再次执行。

- 基础图标按 `data-comp-icon-style` 选择 outline、hand-drawn 或 filled。带文字时标记 aria-hidden，独立图标按钮给出可访问名称。彩色图标保留绘制比例。

### 对比度抽查

按导出值计算两种模式。标记待调整的组合应先换用可读的文字或焦点色，再用于对应场景。

| 组合 | 浅色 | 深色 | 下限 |
| --- | ---: | ---: | ---: |
| 正文 / 页面 | 11.04 | 17.17 | 4.5 |
| 辅助文字 / 页面 | 5.47 | 10.11 | 4.5 |
| 品牌文字 / 主色 | 7.36 | 7.81 | 4.5 |
| 焦点 / 页面 | 7.38 | 7.81 | 3 |
| 链接 / 页面 | 7.38 | 7.81 | 4.5 |
| 正文 / 面板 | 10.88 | 15.13 | 4.5 |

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

> 完整值见同目录下的 `xiaoqing-attic-tokens.css`。

### Color（brand-500 / neutral-500 / feedback-500）
- brand-500: `#365B4B`
- neutral-500: `#9f9387`
- success-500: `#3F8663`
- warning-500: `#C98528`
- danger-500: `#C84E3C`
- info-500: `#4B7B9B`

### Typography
- body: 15px / 1.6
- title: 20px / 1.4
- caption: 12px

### Spacing
- 基数：4px
- 阶梯：0 / 4 / 8 / 12 / 16 / 24 / 32 / 40 / 48px

### Radius
- xs/sm/md/lg/xl/pill: 3/5/6/8/10/999px
