# 江湾工艺馆

用 Node 22，`npm ci` 后执行 `npm run build`，把 `public/` 整个同步到站点根目录。`npm test` 跑冒烟测试。

每个展厅有自己的地址，展签可以在多个展厅使用。抽检人员在构建机上用 `npm run rounds` 取巡馆单，每个展厅一行。走过几个厅后，`npm run visited -- /river/ /loom/` 列出这几页的组件脚本包含的展签源文件，每份只列一次。组件脚本指页面数据里 `componentChunkName` 在 `chunk-map.json` 对应的全部 JS。首页是导览，不参加抽检。报告只在终端查看，不上传。
