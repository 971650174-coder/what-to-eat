# 🍽️ 今天吃什么

广州美食随机选择器 — 网页版已上线！

## 快速链接
- **网页版**: https://971650174-coder.github.io/what-to-eat/
- **GitHub**: https://github.com/971650174-coder/what-to-eat

## 项目结构
```
index.html     ← 🌐 网页版主文件（改这里！）
miniprogram/   ← 📱 微信小程序版
```

## 加餐厅
打开 `index.html`，在 `RESTAURANTS` 对象里按格式加：
```js
'区名': [
  { name: '店名', category: '分类', tags: ['标签'], address: '地址' },
]
```

## 部署
改完代码后跑这两行自动上线：
```bash
git add index.html && git commit -m "🍜 新增餐厅"
git push
```
