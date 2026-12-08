# 设备、窗口与输入法事件

样本采用本地合成数据。`seats/seat-events.ndjson` 提供可作为新场景起点的输入事实。

每一行为一条 JSON 事实。k 表明 focus、window、device、key、composition 或 pointer。boot 是设备连接代次，seq 是设备该代次局部序号。surface 表示接收窗口，phase 是实际目击字段，绝对 tick 毫秒只在同一份会话中用。不同来源到站顺序与发生先后可不同。

## 检查资料

运行环境为 Node.js 22 至 24。依赖来自 Node.js 标准库。已有检查用 `npm test`，验证样本能被读取、按参考格式互相引用以及样本的基础边界。

可以直接复制或改写样本中的标识、时序和内容。文件里的确证或回报按所带的范围适用。
