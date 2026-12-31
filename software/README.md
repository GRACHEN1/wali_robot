# 按处理器划分的软件

优先按处理器和运行环境分区，再按任务拆包。片内加速器由 Linux 调度，M0 是备选。

| 代号 | 目录 | 责任 |
|---|---|---|
| S01 | [A72×4 + A53×3 · Linux](rk3576/linux/) | 产品逻辑与 ROS 2 |
| S02 | [Linux · BSP 与启动](rk3576/linux/bringup/) | 设备树和进程管理 |
| S03 | [Linux · 图传与语义感知](rk3576/linux/vision/) | 双摄、ISP、RGA、NPU、VPU |
| S04 | [Linux · 定位与导航](rk3576/linux/navigation/) | 局部控制和回充 |
| S05 | [Linux · 对话与记忆](rk3576/linux/interaction/) | 本地音频与云端 API |
| S06 | [Linux · 任务与动作](rk3576/linux/behavior/) | 动作编排和优先级 |
| S07 | [独占 A53×1 · RT-Thread / HAL](rk3576/a53-rt/) | 首选小脑 |
| S08 | [实时核 · 四轮底盘](rk3576/a53-rt/chassis/) | 500 Hz 目标周期 |
| S09 | [实时核 · 双臂与头部](rk3576/a53-rt/joints/) | 50 Hz 目标更新 |
| S10 | [实时核 · 保护状态机](rk3576/a53-rt/supervisor/) | 周期检查与事件响应 |
| S11 | [Cortex-M0 · 候选实时核](rk3576/m0/) | 替代路径，默认不启用 |
| S12 | [跨核共享 · 接口契约](shared/) | Linux 与 RTOS 共用 |

[项目主页](../README.md)
