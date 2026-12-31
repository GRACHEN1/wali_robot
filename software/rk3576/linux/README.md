# S01 · A72×4 + A53×3 · Linux

产品逻辑与 ROS 2

## 任务

BSP、媒体、感知、语音、导航、任务管理、日志、更新。按负载调度，避免将 Linux 调度当作实时保护。

## 输入与输出

只经 RPMsg 向实时域提交带期限的目标，读取里程计、状态与拒绝原因。

## 验证

回放图像及雷达数据，模拟断网、进程重启和命令超时，确认驱动不会自动恢复旧动作。

## 子模块

- [Linux · BSP 与启动](bringup/)
- [Linux · 图传与语义感知](vision/)
- [Linux · 定位与导航](navigation/)
- [Linux · 对话与记忆](interaction/)
- [Linux · 任务与动作](behavior/)

[按处理器划分的软件索引](../../README.md) · [系统验证](../../../docs/verification.md)
