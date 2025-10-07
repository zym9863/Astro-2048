# 国际化 (i18n) 功能说明

## 概述

Astro 2048 项目现已支持多语言国际化功能,目前支持中文和英文两种语言。

## 功能特性

- ✅ 完整的中文和英文界面
- ✅ 基于 URL 的语言路由 (`/zh` 和 `/en`)
- ✅ 右上角语言切换器
- ✅ 自动重定向到默认语言(中文)
- ✅ 所有游戏文本都已国际化,包括:
  - 游戏标题和说明
  - 分数显示
  - 按钮文本(新游戏、撤销、重做)
  - 游戏说明
  - 可访问性标签(ARIA labels)

## 文件结构

```
src/
├── i18n/
│   ├── index.ts        # 国际化工具函数和配置
│   ├── zh.json         # 中文翻译
│   └── en.json         # 英文翻译
├── layouts/
│   └── Layout.astro    # 包含语言切换器的布局组件
├── components/
│   └── Game.astro      # 使用国际化的游戏组件
└── pages/
    ├── index.astro     # 重定向到默认语言
    └── [lang]/
        └── index.astro # 语言路由页面
```

## 使用方法

### 1. 访问不同语言版本

- 中文版本: `http://localhost:4321/zh`
- 英文版本: `http://localhost:4321/en`
- 根路径 `/` 会自动重定向到中文版本

### 2. 语言切换

在页面右上角有语言切换器,点击即可切换语言:
- **中文** - 切换到中文界面
- **English** - 切换到英文界面

### 3. 添加新语言

如果需要添加新语言(如日语、韩语等),请按以下步骤操作:

#### 步骤 1: 创建翻译文件

在 `src/i18n/` 目录下创建新的 JSON 文件,例如 `ja.json`:

```json
{
  "game": {
    "title": "2048",
    "score": "スコア",
    "best": "ベスト",
    ...
  }
}
```

#### 步骤 2: 注册新语言

在 `src/i18n/index.ts` 中添加新语言:

```typescript
import ja from './ja.json';

export const languages = {
  zh: '中文',
  en: 'English',
  ja: '日本語'  // 添加新语言
};

export const translations = {
  zh,
  en,
  ja  // 添加新翻译
};
```

#### 步骤 3: 访问新语言版本

新语言会自动生成路由,可以通过 `/ja` 访问。

## 翻译内容

所有翻译内容都在 JSON 文件中维护,主要包括:

### 游戏相关文本

- `game.title` - 游戏标题
- `game.score` - 分数标签
- `game.best` - 最佳分数标签
- `game.newGame` - 新游戏按钮
- `game.undo` - 撤销按钮
- `game.redo` - 重做按钮
- `game.explanation` - 游戏说明
- `game.howToPlay` - 如何玩标题
- `game.howToPlayText` - 玩法说明文本
- `game.shortcuts` - 快捷键说明

### 可访问性标签

- `game.ariaLabels.game` - 游戏区域标签
- `game.ariaLabels.score` - 当前分数标签
- `game.ariaLabels.best` - 最佳分数标签
- `game.ariaLabels.board` - 游戏棋盘标签
- `game.ariaLabels.newGame` - 新游戏按钮标签
- `game.ariaLabels.undo` - 撤销按钮标签
- `game.ariaLabels.redo` - 重做按钮标签
- `game.ariaLabels.position` - 位置标签(带参数)

### 通用文本

- `common.language` - 语言标签
- `common.switchLanguage` - 切换语言标签

## API 参考

### `t(lang, key, params?)` 函数

获取翻译文本的辅助函数。

**参数:**
- `lang: string` - 语言代码(如 'zh', 'en')
- `key: string` - 翻译键,支持点分隔的嵌套键(如 'game.title')
- `params?: Record<string, string | number>` - 可选的参数对象,用于替换占位符

**示例:**
```typescript
t('zh', 'game.title')  // 返回 "2048"
t('zh', 'game.score')  // 返回 "分数"
t('en', 'game.ariaLabels.position', {row: '1', col: '2'})  // 返回 "Position 1,2"
```

### 其他工具函数

- `getTranslations(lang)` - 获取指定语言的完整翻译对象
- `isValidLang(lang)` - 检查语言代码是否有效
- `getLangUrl(targetLang)` - 获取语言切换的 URL

## 默认语言

默认语言设置为中文(`zh`),可以在 `src/i18n/index.ts` 中修改:

```typescript
export const defaultLang = 'zh'; // 修改为其他语言代码
```

## 技术实现

1. **静态路由生成**: 使用 Astro 的 `getStaticPaths()` 为每种支持的语言生成静态页面
2. **组件属性传递**: 通过组件的 `lang` 属性传递当前语言
3. **翻译函数**: 使用 `t()` 函数在模板中动态获取翻译文本
4. **HTML 属性支持**: 使用 `set:html` 指令渲染包含 HTML 标签的翻译内容

## 注意事项

- 所有翻译文本都应该在 JSON 文件中维护,不要在组件中硬编码
- 对于包含 HTML 标签的文本,使用 `set:html` 指令
- 确保所有语言的翻译键保持一致
- 可访问性标签(ARIA labels)也需要翻译
- 语言切换会触发页面重新加载(因为是不同的 URL)

## 部署说明

构建生产版本时,会为每种语言生成独立的静态页面:

```bash
pnpm build
```

生成的文件结构:
```
dist/
├── index.html          # 重定向页面
├── zh/
│   └── index.html      # 中文页面
└── en/
    └── index.html      # 英文页面
```

所有页面都是完全静态的,可以直接部署到任何静态托管服务。
