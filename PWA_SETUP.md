# PWA设置指南

## 📱 PWA功能说明

这个Astro 2048项目已经配置为Progressive Web App (PWA)，支持：

- ✅ 离线游戏体验
- ✅ 安装到桌面/主屏幕
- ✅ 应用程序图标
- ✅ 启动画面
- ✅ 本地缓存

## 🛠️ 使用步骤

### 1. 生成图标
首先确保你有 `icon.png` 文件在项目根目录，然后运行：

```bash
# 安装Python依赖
pip install Pillow

# 生成PWA图标
python generate_icons.py
```

这将在 `public/icons/` 目录中生成所有必需的图标尺寸。

### 2. 构建项目
```bash
npm run build
```

### 3. 预览PWA
```bash
npm run preview
```

### 4. 测试PWA功能

#### 在Chrome/Edge中测试：
1. 打开开发者工具 (F12)
2. 转到 "Application" 标签页
3. 检查 "Manifest" 部分确认配置正确
4. 检查 "Service Worker" 确认已注册
5. 在地址栏中查看安装图标（通常在右侧）

#### 在移动设备上测试：
1. 使用HTTPS服务器（PWA要求HTTPS）
2. 在浏览器中访问应用
3. 应该会看到"添加到主屏幕"的提示

## 📁 文件结构

```
public/
├── manifest.json          # Web App Manifest
├── sw.js                 # Service Worker
├── favicon.ico           # 网站图标
├── icons/                # PWA图标目录
│   ├── icon-16x16.png
│   ├── icon-32x32.png
│   ├── icon-192x192.png
│   ├── icon-512x512.png
│   ├── icon-512x512-maskable.png
│   ├── apple-touch-icon.png
│   └── ... (其他尺寸)
└── ...
```

## ⚙️ PWA配置文件

### manifest.json
包含应用的元数据：
- 应用名称和描述
- 图标配置
- 显示模式（standalone）
- 主题颜色
- 启动URL

### sw.js (Service Worker)
提供离线功能：
- 缓存静态资源
- 离线时提供缓存内容
- 后台更新缓存

## 🚀 部署建议

### 开发环境
```bash
npm run dev
# 注意：localhost上Service Worker可能不工作，使用preview命令
npm run preview
```

### 生产环境
确保：
1. 使用HTTPS（PWA必需）
2. 所有图标文件都已上传
3. manifest.json和sw.js可访问
4. 正确设置Content-Type headers

## 🔧 自定义配置

### 修改应用信息
编辑 `public/manifest.json`：
```json
{
  "name": "你的应用名称",
  "short_name": "短名称",
  "description": "应用描述",
  "theme_color": "#你的主题色",
  "background_color": "#背景色"
}
```

### 添加更多缓存资源
编辑 `public/sw.js` 中的 `STATIC_CACHE_URLS` 数组。

### 修改图标
1. 替换 `icon.png` 为你的图标文件
2. 重新运行 `python generate_icons.py`

## 📊 PWA检查清单

- [ ] 在HTTPS上运行
- [ ] 有有效的manifest.json
- [ ] Service Worker已注册
- [ ] 至少有192x192和512x512的图标
- [ ] 应用在移动设备上可安装
- [ ] 离线时仍可访问基本功能

## 🐛 常见问题

### Service Worker未注册
- 检查浏览器控制台是否有错误
- 确保在HTTPS下运行（localhost除外）
- 确保sw.js文件路径正确

### 安装按钮不显示
- 确保满足PWA安装条件
- 检查manifest.json是否有效
- 使用Chrome DevTools的Lighthouse审计

### 离线功能不工作
- 检查Service Worker是否正确缓存了资源
- 确认缓存策略是否合适
- 查看Network标签页确认请求来源

## 📚 参考资源

- [PWA介绍](https://developer.mozilla.org/zh-CN/docs/Web/Progressive_web_apps)
- [Web App Manifest](https://developer.mozilla.org/zh-CN/docs/Web/Manifest)
- [Service Worker API](https://developer.mozilla.org/zh-CN/docs/Web/API/Service_Worker_API)
- [Astro文档](https://docs.astro.build/)