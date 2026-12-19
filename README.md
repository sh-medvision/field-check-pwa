# 现场点验 离线 App（静态 PWA）
纯静态文件，没有后端，不收集数据。可部署到任意 HTTPS 静态托管（GitHub Pages、Cloudflare Pages 等），首次打开后由 Service Worker 缓存，之后可以离线使用。
数据保存在浏览器 IndexedDB（本机）。升级时修改 sw.js 中的版本号。
