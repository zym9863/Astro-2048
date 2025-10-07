# 国际化功能测试指南

## 快速测试

1. **启动开发服务器**
   ```bash
   pnpm dev
   ```

2. **访问不同语言版本**
   - 打开浏览器访问 http://localhost:4321/
   - 页面会自动重定向到 http://localhost:4321/zh (中文版本)
   - 点击右上角的 "English" 切换到英文版本 (http://localhost:4321/en)
   - 或直接访问 http://localhost:4321/en 查看英文版本

3. **验证翻译内容**

   ### 中文版本 (/zh)
   - 标题: 2048
   - 分数标签: "分数" 和 "最佳"
   - 说明: "合并相同的数字,达到 2048 方块!"
   - 按钮: "新游戏", "撤销", "重做"
   - 玩法说明: "如何玩:" 和相关中文说明文本

   ### 英文版本 (/en)
   - Title: 2048
   - Score labels: "SCORE" and "BEST"
   - Description: "Join the numbers and get to the 2048 tile!"
   - Buttons: "New Game", "Undo", "Redo"
   - Instructions: "HOW TO PLAY:" and related English text

4. **测试语言切换**
   - 在中文页面,点击 "English" 按钮
   - 页面应该跳转到 /en 并显示英文界面
   - 在英文页面,点击 "中文" 按钮
   - 页面应该跳转到 /zh 并显示中文界面

5. **测试游戏功能**
   - 所有游戏功能(移动、合并、撤销、重做)在两种语言下都应正常工作
   - 分数显示应该正确更新
   - 游戏状态应该正确保存和加载

## 构建测试

1. **构建生产版本**
   ```bash
   pnpm build
   ```

2. **预览构建结果**
   ```bash
   pnpm preview
   ```

3. **验证生成的文件**
   检查 `dist/` 目录应包含:
   ```
   dist/
   ├── index.html       # 重定向页面
   ├── zh/
   │   └── index.html   # 中文静态页面
   └── en/
       └── index.html   # 英文静态页面
   ```

## 已知的翻译内容

### 中文 (zh)
- game.title: "2048"
- game.score: "分数"
- game.best: "最佳"
- game.newGame: "新游戏"
- game.undo: "撤销"
- game.redo: "重做"
- game.explanation: "合并相同的数字,达到 <strong>2048 方块!</strong>"
- game.howToPlay: "如何玩:"
- game.howToPlayText: "使用<strong>方向键</strong>移动方块。当两个相同数字的方块碰撞时,它们会<strong>合并成一个!</strong>"
- game.shortcuts: "<strong>快捷键:</strong> Ctrl+Z 撤销, Ctrl+Y 重做。<strong>移动端:</strong> 滑动移动方块。"

### 英文 (en)
- game.title: "2048"
- game.score: "SCORE"
- game.best: "BEST"
- game.newGame: "New Game"
- game.undo: "Undo"
- game.redo: "Redo"
- game.explanation: "Join the numbers and get to the <strong>2048 tile!</strong>"
- game.howToPlay: "HOW TO PLAY:"
- game.howToPlayText: "Use your <strong>arrow keys</strong> to move the tiles. When two tiles with the same number touch, they <strong>merge into one!</strong>"
- game.shortcuts: "<strong>Keyboard shortcuts:</strong> Ctrl+Z to undo, Ctrl+Y to redo. <strong>Mobile:</strong> Swipe to move tiles."

## 截图位置建议

为了更好地展示国际化功能,建议添加以下截图:

1. **中文界面截图** - 保存为 `screenshots/zh-interface.png`
2. **英文界面截图** - 保存为 `screenshots/en-interface.png`
3. **语言切换器截图** - 保存为 `screenshots/language-switcher.png`

## 常见问题

### Q: 为什么访问根路径会重定向?
A: 为了提供更好的用户体验,我们将根路径(`/`)重定向到默认语言(`/zh`)。这样用户总是能看到一个有效的语言版本。

### Q: 如何修改默认语言?
A: 在 `src/i18n/index.ts` 中修改 `defaultLang` 常量:
```typescript
export const defaultLang = 'en'; // 改为英文为默认语言
```

### Q: 语言切换会丢失游戏进度吗?
A: 不会。游戏进度保存在 localStorage 中,与语言无关。切换语言后游戏状态会保持不变。

### Q: 如何添加更多语言?
A: 请参考 [I18N_README.md](I18N_README.md) 中的"添加新语言"章节。

## 成功标准

✅ 所有以下测试都应该通过:

- [ ] 访问 `/` 自动重定向到 `/zh`
- [ ] `/zh` 显示中文界面
- [ ] `/en` 显示英文界面
- [ ] 语言切换器在右上角正确显示
- [ ] 点击语言切换器可以切换语言
- [ ] 当前语言在切换器中高亮显示
- [ ] 所有游戏文本都正确翻译
- [ ] 游戏功能在两种语言下都正常工作
- [ ] 构建生成正确的静态文件
- [ ] 没有控制台错误
- [ ] 移动端也能正常切换语言
