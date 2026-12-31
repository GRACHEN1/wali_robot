# wali_robot

瓦力是一台室内全向陪伴机器人。REV B 采用仿履带固定侧壳、四个独立麦克纳姆轮、两只三轴手臂、双轴发光双目头和正面接触回充。当前仓库用于方案评审、分工与选型，尚无量产 CAD、PCB 或可驱动实机的固件。

**当前建议** · 一颗 RK3576 分区承担大脑和小脑。Linux 管视觉、图传、语音、语义地图、导航和云端 API。独占一颗 A53 运行实时系统，控制四轮与八个总线关节。片内 M0 可作为替代路线。沿用 REV B 机构，旧概念图中的 RDK X5 和 STM32H562 是上一轮硬件方案。

## 快速入口

| 评审问题 | 资料 |
|---|---|
| 主控能否一体化，双摄与电机引脚够不够？ | [RK3576 核心分配、接口表、时序与来源](docs/rk3576.md) |
| 电机买多大，重量变化有什么影响？ | [12 轴选型与推导](docs/motors.md) · [逐轴规格 CSV](docs/axes.csv) |
| 如何按实测质量重算？ | [计算脚本](tools/motors.mjs) · [替换工况](tools/heavier.json) · [回归测试](tools/motors.test.mjs) |
| 哪些结论需要实测才能定板？ | [样机验证清单](docs/verification.md) |

## 按专业分工

| 目录 | 归档原则 | 范围 |
|---|---|---|
| [mechanical](mechanical/) | 装配体 → 子总成 | 底盘、轮毂、减速机构、仿履带壳、电池仓、充电桩、头部、眼睛、机械臂和机身 |
| [hardware](hardware/) | 电气功能模块 | 主控、轮驱、编码器、舵机、双摄、灯光音频、感知、供电、充电、急停和线束 |
| [software](software/) | 处理器 → 运行环境 → 任务 | Linux、A53 实时域、M0 备选、跨核契约 |

## 从功能找到责任模块

| 场景 | 机械 | 硬件 | 软件 |
|---|---|---|---|
| 全向横移 | [底盘与轮毂](mechanical/chassis/) | [H 桥](hardware/wheel-drive/) · [计数](hardware/encoders/) | [四轮速度环](software/rk3576/a53-rt/chassis/) |
| 注视与图传 | [头部](mechanical/head/) · [眼睛](mechanical/head/eyes/) | [双摄](hardware/vision/) · [灯板与语音](hardware/expression/) | [视觉](software/rk3576/linux/vision/) |
| 理解指令并寻找目标 | [安装与视野](mechanical/enclosure/) | [感知](hardware/sensing/) | [交互](software/rk3576/linux/interaction/) · [导航](software/rk3576/linux/navigation/) |
| 挥手与指向 | [双臂](mechanical/arms/) | [舵机](hardware/joints/) | [行为](software/rk3576/linux/behavior/) · [关节](software/rk3576/a53-rt/joints/) |
| 低电量返航 | [充电桩](mechanical/dock/) · [电池仓](mechanical/battery-bay/) | [充电](hardware/charging/) · [电源](hardware/power/) | [导航](software/rk3576/linux/navigation/) · [状态机](software/rk3576/a53-rt/supervisor/) |
| 异常停车 | [车身](mechanical/enclosure/) | [独立保护](hardware/safety/) | [跨核协议](software/shared/) |

每个子目录的 README 记录职责、接口与验证要求。优先验证单轮、单肩、双摄与 AMP 共存，再确定主板及整机结构。模型、密钥、家庭视频和地图不进入公开仓库。
