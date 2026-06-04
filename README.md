# 今天吃什么 🍽️

广州美食随机选择器 — 微信小程序版

## 项目结构

```
吃什么/
├── index.html                       ← 网页版（已存档）
├── index_backup_20260604.html
│
└── miniprogram/                     ← 微信小程序版
    ├── app.js / app.json / app.wxss
    ├── sitemap.json
    ├── project.config.json
    ├── project.private.config.json
    └── pages/index/
        ├── index.js    (逻辑+数据)
        ├── index.wxml  (页面结构)
        └── index.wxss  (样式)
```

## 如何部署到微信上使用

### 第一步：下载微信开发者工具
1. 打开网址：https://developers.weixin.qq.com/miniprogram/dev/devtools/download.html
2. 下载 **Stable Build** 版本（Windows/Mac 选对应的）
3. 安装并打开

### 第二步：获取 AppID（二选一）

**方案A：用测试号（最简单）**
- 打开开发者工具 → 点"测试号" → 自动生成一个临时 AppID
- ⚠️ 测试号只能在自己手机上预览，不能分享给好友

**方案B：注册自己的小程序（建议）**
1. 打开 https://mp.weixin.qq.com/ → 点"立即注册"
2. 选择"小程序"类型 → 填写邮箱密码
3. 主体类型选"个人" → 实名认证即可
4. 注册成功后，在"开发"→"开发设置"里找到 AppID

### 第三步：导入项目
1. 打开微信开发者工具
2. 点"导入项目"
3. 项目目录选择：`桌面/吃什么/miniprogram`
4. AppID 填写上一步获取的
5. 点击"确定"导入

### 第四步：在手机上预览
1. 在开发者工具中，点工具栏的「预览」按钮
2. 用微信扫码即可在手机上打开
3. 想分享给好友 → 点右上角「···」→ 转发

## 注意
- 小程序每次修改代码后，开发者工具会自动刷新
- 如果需要正式发布到微信（让别人能搜索到），需要提交审核
- 当前版本已配置分享功能，好友收到后可直接打开
