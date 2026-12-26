# 开局一座基地图标资源

[Valley](valley/) 目录包含 17 个为本游戏绘制的原创 SVG。selection.json 中的 original 表示保留原作的多色分区。其余 23 个图集位置使用下述第三方作品。

Icons made by Lorc, Delapouite and Skoll. 来源为 [Game-icons.net](https://game-icons.net/)，许可为 [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/)。保留官网原始 SVG 和 license.txt。每个文件的上级目录对应作者，文件名对应作品名。发布的图标调整了配色、描边、尺寸和排列，同一作品可用于多个不同色的功能图标。

游戏首页左下角的 ⓘ 可以翻页查看作者、作品名、来源、许可与修改说明。新增作者时须同步更新 mini/icons.js 中的作者映射和署名。

selection.json 按图集顺序列出用途、源文件和配色。在仓库根目录执行 npm run game:icons 重新生成 mini/game-icons.png。该离线构建步骤需要 Python、Playwright Chromium 与 Pillow，可选 oxipng。提交新图集后，执行 npm run build 和 npm test 检查网页、微信与抖音。运行时不加载 SVG，不访问外部服务。
