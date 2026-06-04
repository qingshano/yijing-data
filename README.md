# 易经六十四卦结构化数据集 (Yijing Structured Dataset)

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

本项目提供了一套高精度的、结构化的《周易》六十四卦数据集。适用于国学研究、应用开发（如 HarmonyOS/iOS/Android 应用、Web 网站）、算法分析等。

## 🌟 特点
- **数据完整**：包含卦名、卦象二进制、八宫所属、上下卦、卦辞、爻辞（含爻象）、彖传、大象传。
- **关系完备**：显式关联了每一卦的**互卦**、**错卦**、**综卦**的 ID。
- **类型安全**：附带 JSON Schema，支持自动化格式校验。
- **多端友好**：提供分卷加载模式，适合低内存/按需懒加载环境。

## 📂 项目结构

```
├── source/                    # 原始数据与处理脚本
│   ├── gua_data.json          # 原始单文件全量数据 (用于整体备份/其他工具调用)
│   └── split_data.js          # 数据拆分脚本 (可重新生成 data/ 目录下的所有文件)
├── data/                      # 核心拆分数据
│   ├── index.json             # 骨架索引 (极小，包含名称与基本卦象，用于列表/搜索)
│   ├── relations.json         # 卦象变换关系表 (互卦/错卦/综卦的 ID 映射)
│   └── hexagrams/             # 64卦独立详细数据 (01.json - 64.json)
├── LICENSE                    # 开源协议 (MIT)
├── schema.json                # JSON Schema 校验文件
└── README.md                  # 本文档说明
```

---

## 📖 数据结构定义

### 1. 骨架索引 (`data/index.json`)
用于导航、快速渲染列表或搜索，避免一次性加载长篇文本。

| 字段名 | 类型 | 说明 | 示例 |
| :--- | :--- | :--- | :--- |
| `id` | number | 卦序 (1-64，按通行本顺序) | `1` |
| `name` | string | 单字卦名 | `"乾"` |
| `fullName` | string | 卦全名 | `"乾为天"` |
| `gongName` | string | 所属八宫 | `"乾宫"` |
| `guaXiang` | string | 阴阳六爻二进制 (1为阳爻，0为阴爻，自下而上) | `"111111"` |
| `upperGua` | string | 上卦 (外卦) | `"乾"` |
| `lowerGua` | string | 下卦 (内卦) | `"乾"` |

---

### 2. 关系表 (`data/relations.json`)
用于建立错、综、互卦的图谱关系。

| 字段名 | 类型 | 说明 | 示例 |
| :--- | :--- | :--- | :--- |
| `id` | number | 当前卦 ID | `1` |
| `huGua` | number | 互卦的卦 ID | `1` |
| `cuoGua` | number | 错卦的卦 ID | `2` |
| `zongGua` | number | 综卦的卦 ID | `1` |

---

### 3. 单卦详单 (`data/hexagrams/{id}.json`)
每个文件（如 `01.json` 到 `64.json`）包含该卦的完整文本：

| 字段名 | 类型 | 说明 |
| :--- | :--- | :--- |
| `guaCi` | string | 卦辞 |
| `tuanZhuan` | string | 彖传 |
| `xiangZhuan` | string | 大象传 |
| `yaoCi` | array | 六爻爻辞列表 (自下而上，从初爻到上爻) |

#### `yaoCi` 子项结构
- `position` (string): 爻位名称，如 `"初九"`, `"六二"`
- `content` (string): 爻辞与小象传合文本

---

## 🛠️ 使用示例

### JavaScript / Node.js 动态读取
```javascript
const path = require('path');

// 1. 快速加载列表索引
const guaList = require('./data/index.json');
console.log(`已加载 ${guaList.length} 卦的索引。`);

// 2. 根据 ID 动态加载详情
function getGuaDetail(id) {
  const paddedId = String(id).padStart(2, '0');
  return require(`./data/hexagrams/${paddedId}.json`);
}

const qianGua = getGuaDetail(1);
console.log(qianGua.fullName); // "乾为天"
console.log(qianGua.yaoCi[0].content); // "潜龙，勿用。 象曰：潜龙勿用，阳在下也。"
```

## 🤝 参与贡献
欢迎大家纠正错别字或改进标点符号：
1. 修改 `data/hexagrams/` 目录下的相应 JSON 文件。
2. 提 PR 即可。

## 📄 开源许可
本数据集的代码和数据部分均基于 [MIT License](./LICENSE) 协议开源。
