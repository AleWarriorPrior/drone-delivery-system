# 无人机配送系统 - 演示版

## 📦 系统概述

这是一个完整的无人机配送管理系统，包含飞行控制、运单管理、智能柜管理等核心功能模块。

## 🚀 快速开始

### 方法一：直接打开
1. 解压 ZIP 文件到任意目录
2. 双击打开 `index.html` 文件即可查看主页面
3. 所有页面通过导航栏相互链接

### 方法二：使用本地服务器（推荐）
1. 解压 ZIP 文件到任意目录
2. 在解压目录中打开命令行/终端
3. 运行：`node server.js`（需要安装 Node.js）
4. 在浏览器中访问：`http://localhost:3000`

## 📋 功能模块

### 1. 仪表盘 (Dashboard)
- 系统整体数据概览
- 实时监控状态
- 关键指标展示

### 2. 飞行控制 (Flight Control)
- 实时监控所有无人机位置
- 查看无人机飞行轨迹
- 点击无人机查看详细信息
- 状态：飞行中、待命、充电中等

### 3. 无人机管理 (Drone Management)
- 无人机列表
- 无人机详情查看
- 维护记录管理
- 电池状态监控

### 4. 运单管理 (Order Management)
- 运单列表查询
- 状态筛选（待配送、配送中、已完成等）
- 智能柜取货状态（待取货、已取货、超期未取货）
- 运单详情查看

### 5. 运单详情 (Order Detail)
- 货品清单 Tab
- 状态变更日志 Tab
- 智能柜取货信息展示
- 配送路线信息

### 6. 航线管理 (Route Management)
- 航线列表
- 航线规划
- 航线编辑
- 航线申请

### 7. 智能柜管理 (Cabinet Management)
- 智能柜列表
- 维护记录管理
- 柜体状态监控

## 📊 运单状态说明

| 状态 | 说明 |
|------|------|
| pending | 待配送 |
| assigned | 已派单 |
| in_transit | 配送中 |
| delivered | 已送达 |
| completed | 已完成 |
| cancelled | 已取消 |
| waiting_pickup | 待取货（智能柜场景） |
| picked_up | 已取货（智能柜场景） |
| overdue | 超期未取货（智能柜场景） |

## 🎨 技术特点

- **纯前端实现**：使用原生 HTML/CSS/JavaScript
- **地图集成**：腾讯地图 API 用于可视化
- **响应式设计**：适配不同屏幕尺寸
- **模块化结构**：清晰的页面划分和代码组织

## 📁 文件结构

```
drone-delivery-system/
├── index.html              # 主导航页面
├── server.js               # 本地服务器（可选）
├── pages/                  # 所有功能页面
│   ├── dashboard.html
│   ├── flight-control.html
│   ├── drone-list.html
│   ├── drone-detail.html
│   ├── drone-battery.html
│   ├── drone-maintenance.html
│   ├── order-management.html
│   ├── order-detail.html
│   ├── route-list.html
│   ├── route-plan.html
│   ├── route-edit.html
│   ├── route-apply.html
│   ├── cabinet-list.html
│   └── cabinet-maintenance.html
├── scripts/                # JavaScript 脚本
│   └── app.js
├── styles/                 # CSS 样式
│   └── main.css
└── 路线规划重构说明.md      # 技术文档
```

## ⚠️ 注意事项

1. **地图功能**：飞行控制页面使用腾讯地图 API，需要网络连接
2. **演示数据**：当前系统使用模拟数据进行演示
3. **浏览器兼容**：推荐使用 Chrome、Edge、Firefox 等现代浏览器
4. **本地服务器**：如需完整功能，建议使用本地服务器运行

## 📞 技术支持

如有问题或需要定制开发，请联系技术团队。

---

**版本**：1.0.0  
**更新日期**：2026-03-18
