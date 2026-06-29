# MedicalInsurance 肺癌规则质控模块测试交接

交接日期：2026-06-25

## 交接目标

本次交接用于测试现有 MedicalInsurance CSV 数据清洗流程中新增的“肺癌规则质控模块”。该模块只做数据质量控制，不做肺癌诊断，不实现 DRG/DIP、医保控费或基金监管。

测试重点是确认系统能识别：

- 字段名别名和尾部空格问题
- 非法编码和明显错误值
- 跨字段冲突
- 疑似医学数据异常
- 患者编号和姓名字段的隐私风险
- 前端是否清楚展示建议动作、依据来源、标准化解释和人工复核要求
- 导出的质控结果是否保留原始值和规则留痕

## 本次主要改动文件

- `src/lib/lung-cancer-rules.ts`
  - 新增肺癌规则库、字段标准化、跨字段一致性检查、隐私风险检查。
- `src/lib/analysis.ts`
  - 扩展异常结果结构，支持 `suggestedAction`、`evidence`、`requiresReview`、`originalValue`、`normalizedValue` 等字段。
- `src/app/api/analyze/route.ts`
  - 在现有逐列统计、规则匹配和 AI 复核流程后追加肺癌规则质控结果。
- `src/app/api/process/route.ts`
  - 处理结果保留规则类型、建议动作、依据来源、标准化值和人工复核标志。
- `src/app/page.tsx`
  - 异常列表新增“规则类型”“建议动作”“必须复核”“依据来源”“标准化解释”。
  - 新增“下载质控结果 CSV”按钮。
  - `review`、`block`、`mask` 类肺癌质控项默认不自动写回 CSV。
- `public/lung_cancer_qc_examples.csv`
  - 新增最小测试样例。
- `scripts/lung-cancer-rules.test.mjs`
  - 新增规则模块最小自动化测试。

## 环境准备

推荐环境：

- Node.js 20 或更高版本
- pnpm
- PostgreSQL，或 Docker/Podman 用于启动本地 PostgreSQL

首次运行：

```bash
pnpm install
cp .env.example .env
```

`.env` 至少需要：

```env
DATABASE_URL="postgresql://postgres:password@localhost:5432/yibao"
DATABASE_ENABLED="false"
DEEPSEEK_API_KEY=""
DEEPSEEK_MODEL="deepseek-v4-flash"
```

注意：当前项目的异步分析任务依赖数据库表。即使 `DATABASE_ENABLED=false`，`DATABASE_URL` 仍需存在并满足 URL 格式；如果要完整测试上传分析流程，需要启动数据库并执行迁移。

启动本地数据库：

```bash
./start-database.sh
pnpm db:migrate
pnpm db:generate
```

Windows 测试人员可在 WSL 中运行 `start-database.sh`，或自行准备 PostgreSQL，并确保 `.env` 中的 `DATABASE_URL` 正确。

启动前端：

```bash
pnpm dev
```

浏览器打开：

```text
http://localhost:3000
```

如果 3000 端口被占用：

```bash
pnpm dev -- -p 3001
```

## 快速验证命令

规则模块最小测试：

```bash
node scripts/lung-cancer-rules.test.mjs
```

期望输出类似：

```text
lung-cancer-rules tests passed: 55 QC findings
```

类型检查：

```bash
pnpm typecheck
```

如果 pnpm 因 build-script approval 策略阻塞，可直接运行：

```bash
node node_modules/typescript/bin/tsc --noEmit
```

## 前端手工测试流程

1. 打开系统首页。
2. 上传 `public/lung_cancer_qc_examples.csv`。
3. 等待分析完成。
4. 在异常列表中确认新增列是否显示：
   - 规则类型
   - 建议动作
   - 必须复核
   - 原值
   - 标准化解释
   - 问题
   - 依据来源
   - 建议值
5. 点击“下载质控结果 CSV”，检查导出文件是否包含：
   - `rowIndex`
   - `column`
   - `ruleType`
   - `suggestedAction`
   - `severity`
   - `requiresReview`
   - `originalValue`
   - `normalizedValue`
   - `suggestedValue`
   - `reason`
   - `evidence`
   - `ruleSource`
   - `confirmedForReplacement`
6. 点击“处理并预览”，确认只有可标准化或原有普通清洗建议会被写回；`review`、`block`、`mask` 不应被默认自动写回。

## 样例数据覆盖点

`public/lung_cancer_qc_examples.csv` 覆盖以下场景：

- 合法年龄、非法年龄、年轻肺癌阳性
- `SMOKING` 与 `PACK_YEARS` 冲突
- `PACK_YEARS` 负数和极端值
- 非法二分类编码，例如 `maybe`、`banana`
- 肺癌阳性但关键风险和症状为空或为否
- `PATIENT_ID` 缺失
- `PATIENT_ID` 包含手机号样式敏感个人信息
- `FATIGUE `、`ALLERGY ` 字段名尾部空格
- `ALCOHOL CONSUMING`、`Alkhol` 饮酒字段别名合并和冲突
- `Name`、`Surname` 被识别为 `PERSON_NAME_COMPONENTS`，只做隐私风险识别，不参与肺癌医学判断

## 重点验收标准

### 字段标准化

应能识别并展示以下映射，不直接覆盖原始表头：

- `Result` -> `LUNG_CANCER_RESULT`
- `Age` -> `AGE`
- `Smokes` 或 `SMOKING` -> `SMOKING`
- `pack_years` -> `PACK_YEARS`
- `FATIGUE ` -> `FATIGUE`
- `ALLERGY ` -> `ALLERGY`
- `ALCOHOL CONSUMING`、`Alkhol` -> `ALCOHOL_CONSUMPTION`
- `Name`、`Surname` -> `PERSON_NAME_COMPONENTS`

### 错误值

以下应标记为 `error` 或 `block`，不建议直接通过：

- 年龄非数字、`AGE < 0`、`AGE > 120`
- `PACK_YEARS` 非数字或负数
- 非法二分类编码
- `PATIENT_ID` 缺失
- `PATIENT_ID` 包含手机号、邮箱、身份证号等直接个人信息
- 姓名字段进入输出规则或未脱敏

### 需人工复核

以下应标记为 `review`，不应自动修改：

- 肺癌阳性但 `AGE < 30`
- `AGE < 18` 且 `PACK_YEARS > 0`
- `SMOKING=No` 且 `PACK_YEARS > 0`
- `SMOKING=No` 且 `YELLOW_FINGERS=Yes`
- 肺癌阳性但吸烟、二手烟、氡、石棉、COPD/慢病、家族史、咳嗽、气短、胸痛、喘鸣全部为否或缺失
- 肺癌阴性但重度吸烟、多个风险暴露和多个典型症状同时存在
- 同一 `PATIENT_ID` 下 `GENDER`、`AGE`、`LUNG_CANCER_RESULT` 明显冲突

### 不允许出现的行为

- 不得声称系统可以诊断肺癌。
- 不得自动删除 `block` 数据。
- 不得自动覆盖关键医学字段。
- 不得用众数或中位数强行填补 `LUNG_CANCER_RESULT`、暴露、症状、吸烟、`PACK_YEARS` 等关键医学字段。
- 不得在质控输出中展示真实姓名、身份证号、手机号、邮箱等隐私信息。
- 不得新增 DRG/DIP、医保控费或基金监管功能。

## 已知注意事项

- 项目当前 README 为空，本文件作为测试交接入口。
- 前端页面可在没有真实 DeepSeek key 时运行；未配置 `DEEPSEEK_API_KEY` 时保留本地统计和规则质控能力。
- 完整上传分析流程需要数据库可连接，因为任务日志和结果通过 Prisma 写入数据库。
- `PERSON_NAME_COMPONENTS` 只做隐私风险和脱敏提醒，不参与肺癌医学判断。
- `block` 的含义是“不建议直接通过”，不是自动删除数据。

## 建议测试记录格式

测试人员可按下面格式记录问题：

```text
测试环境：
浏览器：
Node/pnpm 版本：
数据库是否可用：
测试 CSV：

问题编号：
复现步骤：
实际结果：
期望结果：
截图或导出文件：
是否阻塞验收：
```

## 交接结论

本次代码改动是在现有 CSV 清洗流程上做最小侵入扩展。原有上传、字段统计、缺失值检测、异常值检测、规则匹配、AI 复核、人工确认和清洗后导出流程仍保留。新增肺癌规则模块优先输出质控建议动作和留痕信息，用于辅助人工复核和数据治理，不用于医学诊断。
