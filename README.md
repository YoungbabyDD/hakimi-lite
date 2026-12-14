# 哈基米消消 · 规则版源码

从《哈基米消消》的叠牌、七格槽和三同消除玩法提炼出来的独立单关样板。按原规则改写为原生 HTML、CSS 和 JavaScript；不依赖 Cocos、平台 SDK、账号或第三方包。没有正式版美术、音频、广告、存档、包名、AppID 或密钥，也不是微信或其他平台的可上传发行包。

## 运行
在解压目录执行 `python -m http.server 8000`，打开 `http://localhost:8000`。由于使用 ES Modules，请用本地 HTTP 访问，不要直接双击 HTML。

## 规则
只能取没有被更高一层覆盖的牌。同类牌在七格槽里排在一起；三张相同牌会立即消除。先消除，再判定槽是否已满。清空全部牌即通关。

## 文件
- `rules.mjs`：层叠判定、取牌、槽位与输赢逻辑。改 `STACKS` 可编辑示例布局。
- `index.html`、`style.css`、`app.mjs`：占位试玩界面。
- `rules.test.mjs`：使用 Node 自带的测试工具，执行 `node --test rules.test.mjs`。

## 开源许可
本仓库的精简版源码使用 MIT 许可，见 [LICENSE](LICENSE)。正式版游戏、美术、音频、广告组件及平台配置不包含在本仓库或其授权范围内。
