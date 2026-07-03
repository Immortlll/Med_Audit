export default function PicPage() {
  return (
    <main className="min-h-screen bg-white font-sans text-[#1a2a4a] antialiased">

      {/* ══════════════════════════════════════════════
          HERO  — 蓝色渐变顶部
      ══════════════════════════════════════════════ */}
      <section className="relative overflow-hidden bg-linear-to-br from-[#0c2d88] via-[#1350cc] to-[#0f82e0] px-6 pt-14 pb-10">
        {/* 光晕装饰 */}
        <div className="pointer-events-none absolute -top-20 -right-20 h-72 w-72 rounded-full bg-white/5 blur-3xl" />
        <div className="pointer-events-none absolute top-10 right-8 h-44 w-44 rounded-full border border-white/10" />
        <div className="pointer-events-none absolute top-16 right-14 h-32 w-32 rounded-full border border-white/10" />

        <div className="relative mx-auto max-w-4xl">
          <div className="flex flex-col gap-10 md:flex-row md:items-center">

            {/* 左：主标题 + 角色 */}
            <div className="flex-1">
              <h1 className="text-5xl font-black leading-tight tracking-wider text-white drop-shadow sm:text-6xl">
                数据治理赋能
              </h1>
              <h1 className="mt-1 text-5xl font-black leading-tight tracking-wider text-white drop-shadow sm:text-6xl">
                精准医保监管
              </h1>
              <p className="mt-4 text-base font-medium tracking-[0.25em] text-blue-200">
                —— 医保数据清洗溯定平台 ——
              </p>

              <div className="mt-8 space-y-3">
                {[
                  { label: "国家", sub: "医保督查（Med-Audit）" },
                  { label: "省级", sub: "医疗保障局" },
                  { label: "医疗", sub: "医疗机构" },
                ].map((r) => (
                  <div key={r.label} className="flex items-center gap-3 text-sm">
                    <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white/20 ring-1 ring-white/30">
                      <svg viewBox="0 0 16 16" fill="currentColor" className="h-3.5 w-3.5 text-white">
                        <circle cx="8" cy="5.5" r="2.5" />
                        <path d="M2 13.5c0-3 2.7-5 6-5s6 2 6 5H2z" />
                      </svg>
                    </span>
                    <span className="font-bold text-white">{r.label}：</span>
                    <span className="text-blue-100">{r.sub}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* 右：肺部视觉 */}
            <div className="relative mx-auto flex h-52 w-52 shrink-0 items-center justify-center md:mx-0 md:h-60 md:w-60">
              <div className="absolute inset-0 rounded-full bg-blue-400/20 blur-2xl" />
              <div className="absolute h-52 w-52 rounded-full border border-white/15" />
              <div className="absolute h-40 w-40 rounded-full border border-cyan-300/25" />
              <div className="absolute h-28 w-28 rounded-full border border-cyan-200/30" />
              <div className="absolute h-16 w-16 rounded-full bg-cyan-400/20" />
              <svg viewBox="0 0 100 110" fill="none" stroke="currentColor" strokeWidth="1.4"
                className="relative h-28 w-28 text-cyan-100" aria-hidden="true">
                <path strokeLinecap="round" d="M50 12v16" />
                <path strokeLinecap="round"
                  d="M50 28c-6 0-11 3-14 8-4 7-5 17-4 26 2 8 6 14 11 15s11-1.5 13-7V28" />
                <path strokeLinecap="round"
                  d="M50 28c6 0 11 3 14 8 4 7 5 17 4 26-2 8-6 14-11 15s-11-1.5-13-7" />
                <path strokeLinecap="round" d="M28 42c-6 3-9 10-9 18 0 7 3 12 8 15" />
                <path strokeLinecap="round" d="M72 42c6 3 9 10 9 18 0 7-3 12-8 15" />
              </svg>
            </div>
          </div>
        </div>

        {/* 底部城市剪影 */}
        <svg viewBox="0 0 1440 60" preserveAspectRatio="none" aria-hidden="true"
          className="absolute bottom-0 left-0 w-full opacity-15 fill-white">
          <path d="M0 60V45l30-15 20 10 15-20h10l15 10 20-25 10 5 10-15h10l15 20 25-10 20 15 20-5 15 10 30-20 20 5 15-10 20 15 25-5 30 10V60H0z" />
        </svg>
      </section>

      {/* ══════════════════════════════════════════════
          平台定义
      ══════════════════════════════════════════════ */}
      <section className="bg-[#f2f6ff] px-6 py-12">
        <div className="mx-auto max-w-4xl">
          <SecTitle color="blue">平台定义</SecTitle>

          <p className="mt-6 text-base leading-8 text-[#3a4f72]">
            医保数据清洗溯定平台围绕医保监管多个职能领域组织，智能运用大数据分析及 AI 技术，
            整合多源异构的医保数据资源，能力覆盖数据接入、清洗、校验、溯源及分析报告全链路，
            有力支撑医保基金安全监管，助力医保治理体系现代化建设。
          </p>

          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            {[
              {
                icon: "🏛️",
                title: "覆盖多源数据接入",
                desc: "打通医保、医疗、医药多维度数据通道，汇聚全量异构数据资源",
              },
              {
                icon: "⚙️",
                title: "智能规则清洗引擎",
                desc: "内置行业规则库与 AI 模型，自动识别并修复各类数据质量问题",
              },
              {
                icon: "🔍",
                title: "全链路溯源审计",
                desc: "每条数据修改均留痕可追溯，全面满足合规监管审计要求",
              },
            ].map((item) => (
              <div key={item.title}
                className="rounded-2xl border border-blue-100 bg-white p-5 shadow-sm">
                <span className="text-2xl">{item.icon}</span>
                <p className="mt-3 font-bold text-[#1350cc]">{item.title}</p>
                <p className="mt-2 text-sm leading-6 text-[#5a6f8a]">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════
          数据清洗全流程
      ══════════════════════════════════════════════ */}
      <section className="bg-white px-6 py-12">
        <div className="mx-auto max-w-4xl">
          <SecTitle color="blue">数据清洗全流程</SecTitle>

          {/* 顶部：多源数据接入 */}
          <div className="mt-8 rounded-2xl border border-blue-100 bg-[#f2f6ff] p-5">
            <p className="mb-4 text-xs font-bold uppercase tracking-widest text-[#1350cc]">
              多源数据接入
            </p>
            <div className="grid grid-cols-3 gap-3 sm:grid-cols-6">
              {[
                { label: "门诊数据", icon: "📋" },
                { label: "住院数据", icon: "🏥" },
                { label: "药品数据", icon: "💊" },
                { label: "耗材数据", icon: "🔧" },
                { label: "检查数据", icon: "🔬" },
                { label: "费用数据", icon: "💰" },
              ].map((s) => (
                <div key={s.label}
                  className="flex flex-col items-center gap-1.5 rounded-xl border border-blue-200 bg-white px-2 py-3 text-center shadow-sm">
                  <span className="text-xl">{s.icon}</span>
                  <span className="text-xs font-medium text-[#1a2a4a]">{s.label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* 流程步骤箭头 */}
          <div className="my-4 flex items-center justify-center">
            <ArrowDown />
          </div>

          {/* 核心平台 + 7步流程 */}
          <div className="rounded-2xl border-2 border-[#1350cc]/20 bg-linear-to-b from-[#e8f0ff] to-white p-6">
            <div className="flex flex-wrap items-center justify-center gap-2">
              {[
                { n: "01", t: "数据接入" },
                { n: "02", t: "格式校验" },
                { n: "03", t: "规则清洗" },
                { n: "04", t: "异常检测" },
                { n: "05", t: "智能修复" },
                { n: "06", t: "溯源记录" },
                { n: "07", t: "标准输出" },
              ].map((s, i) => (
                <div key={s.n} className="flex items-center gap-1.5">
                  <div className="flex flex-col items-center">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-linear-to-br from-[#1350cc] to-[#0f82e0] text-xs font-black text-white shadow-md">
                      {s.n}
                    </div>
                    <span className="mt-1.5 text-xs font-medium text-[#1350cc]">{s.t}</span>
                  </div>
                  {i < 6 && (
                    <svg viewBox="0 0 16 16" className="h-4 w-4 text-blue-300" fill="currentColor">
                      <path d="M6 3l5 5-5 5" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" />
                    </svg>
                  )}
                </div>
              ))}
            </div>

            <div className="mt-6 flex justify-center">
              <div className="flex items-center gap-4 rounded-2xl border border-[#1350cc]/30 bg-linear-to-br from-[#1350cc] to-[#0f82e0] px-8 py-4 shadow-lg">
                <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.5"
                  className="h-10 w-10 text-white" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round"
                    d="M16 3 5 7v10c0 7 4.8 12.9 11 14.7C22.2 29.9 27 24 27 17V7L16 3z" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="m11 16 3.5 3.5L21 12" />
                </svg>
                <div>
                  <p className="font-bold text-white">医保数据清洗溯定平台</p>
                  <p className="mt-0.5 text-xs text-blue-200">AI 智能驱动 · 全链路治理</p>
                </div>
              </div>
            </div>
          </div>

          {/* 箭头 */}
          <div className="my-4 flex items-center justify-center">
            <ArrowDown />
          </div>

          {/* 底部：标准化输出 */}
          <div className="rounded-2xl border border-cyan-100 bg-[#f0fbff] p-5">
            <p className="mb-4 text-xs font-bold uppercase tracking-widest text-[#0a7cc0]">
              标准化输出
            </p>
            <div className="grid grid-cols-3 gap-3 sm:grid-cols-5">
              {[
                { label: "清洁数据集", icon: "✅" },
                { label: "质量报告", icon: "📊" },
                { label: "溯源日志", icon: "🕒" },
                { label: "异常预警", icon: "⚠️" },
                { label: "统计分析", icon: "📈" },
              ].map((o) => (
                <div key={o.label}
                  className="flex flex-col items-center gap-1.5 rounded-xl border border-cyan-200 bg-white px-2 py-3 text-center shadow-sm">
                  <span className="text-xl">{o.icon}</span>
                  <span className="text-xs font-medium text-[#1a2a4a]">{o.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════
          核心能力
      ══════════════════════════════════════════════ */}
      <section className="bg-[#f2f6ff] px-6 py-12">
        <div className="mx-auto max-w-4xl">
          <SecTitle color="blue">核心能力</SecTitle>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {coreCaps.map((cap) => (
              <div key={cap.title}
                className="group rounded-2xl border border-blue-100 bg-white p-5 shadow-sm transition-all hover:-translate-y-0.5 hover:border-[#1350cc]/40 hover:shadow-md">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-linear-to-br from-[#1350cc]/15 to-[#0f82e0]/15 text-[#1350cc] ring-1 ring-[#1350cc]/20 group-hover:from-[#1350cc]/25 group-hover:to-[#0f82e0]/25">
                  {cap.icon}
                </div>
                <h3 className="font-bold text-[#1a2a4a]">{cap.title}</h3>
                <p className="mt-2 text-xs leading-5 text-[#6a7f9a]">{cap.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════
          应用价值
      ══════════════════════════════════════════════ */}
      <section className="bg-white px-6 py-12">
        <div className="mx-auto max-w-4xl">
          <SecTitle color="blue">应用价值</SecTitle>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {appValues.map((v) => (
              <div key={v.title}
                className="rounded-2xl border border-blue-100 bg-linear-to-b from-[#e8f0ff] to-white p-6 text-center shadow-sm transition hover:shadow-md">
                <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-linear-to-br from-[#1350cc] to-[#0f82e0] text-white shadow-md">
                  {v.icon}
                </div>
                <h3 className="font-bold text-[#1350cc]">{v.title}</h3>
                <p className="mt-2 text-sm leading-6 text-[#6a7f9a]">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════
          FOOTER
      ══════════════════════════════════════════════ */}
      <footer className="bg-linear-to-r from-[#0c2d88] to-[#1350cc] px-6 py-10 text-center">
        <p className="text-xl font-bold tracking-[0.2em] text-white">
          让数据更有价值&emsp;让法治更有智慧
        </p>
        <p className="mt-3 text-sm tracking-[0.4em] text-blue-300">
          合规&ensp;|&ensp;安全&ensp;|&ensp;智慧
        </p>
      </footer>
    </main>
  );
}

/* ─── 工具组件 ──────────────────────────────────────────── */

function SecTitle({ children, color = "blue" }: { children: React.ReactNode; color?: string }) {
  void color;
  return (
    <div className="flex items-center gap-3">
      <div className="h-7 w-1.5 rounded-full bg-linear-to-b from-[#1350cc] to-[#0f82e0]" />
      <h2 className="text-2xl font-black tracking-wide text-[#1a2a4a]">{children}</h2>
    </div>
  );
}

function ArrowDown() {
  return (
    <div className="flex flex-col items-center gap-1">
      <div className="h-6 w-0.5 bg-[#1350cc]/30" />
      <svg viewBox="0 0 16 16" className="h-5 w-5 text-[#1350cc]/50" fill="currentColor">
        <path d="M8 3v8M4 8l4 4 4-4" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round" />
      </svg>
    </div>
  );
}

/* ─── 核心能力数据 ──────────────────────────────────────── */
const coreCaps = [
  {
    title: "数据溯源追踪",
    desc: "全链路数据血缘记录，每条修改均可追溯源头，审计留痕完整可信。",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-6 w-6">
        <circle cx="5" cy="12" r="2" /><circle cx="12" cy="5" r="2" />
        <circle cx="19" cy="12" r="2" /><circle cx="12" cy="19" r="2" />
        <path strokeLinecap="round" d="M7 12h5M12 7v5M17 12h-5M12 17v-5" />
      </svg>
    ),
  },
  {
    title: "智能数据清洗",
    desc: "AI 驱动异常检测与智能修复，统计规则与深度学习双引擎协同。",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-6 w-6">
        <path strokeLinecap="round" d="M12 3v2m6.36 1.64-1.41 1.41M21 12h-2M18.36 18.36l-1.41-1.41M12 21v-2M6.05 18.36l1.41-1.41M3 12h2M5.64 5.64l1.41 1.41" />
        <circle cx="12" cy="12" r="4" />
      </svg>
    ),
  },
  {
    title: "专家级知识库",
    desc: "内置医保政策规则与医学编码规范，支持自定义规则动态扩展。",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-6 w-6">
        <path strokeLinecap="round" strokeLinejoin="round"
          d="M12 6.25V19M12 6.25C10.9 5.5 9.4 5 7.5 5 5.6 5 4.1 5.5 3 6.25V19c1.1-.75 2.6-1.25 4.5-1.25s3.4.5 4.5 1.25M12 6.25C13.1 5.5 14.6 5 16.5 5s3.4.5 4.5 1.25V19c-1.1-.75-2.6-1.25-4.5-1.25S13.1 18.25 12 19" />
      </svg>
    ),
  },
  {
    title: "多维数据分析",
    desc: "结合统计模型与 AI 复核，多角度评估数据质量并生成分析报告。",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-6 w-6">
        <path strokeLinecap="round" strokeLinejoin="round"
          d="M3 17l4-8 4 4 4-6 4 4" /><rect x="3" y="3" width="18" height="18" rx="2" />
      </svg>
    ),
  },
  {
    title: "安全可信架构",
    desc: "数据脱敏、权限隔离、加密传输，确保敏感医疗信息全程安全。",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-6 w-6">
        <path strokeLinecap="round" strokeLinejoin="round"
          d="M12 3 4 6.5v7C4 18 7.6 22 12 23.5 16.4 22 20 18 20 13.5v-7L12 3z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="m9 12.5 2 2 4-4" />
      </svg>
    ),
  },
  {
    title: "标准体系建设",
    desc: "对齐国家医保局数据标准，推动医保数据规范化与互联互通。",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-6 w-6">
        <path strokeLinecap="round" strokeLinejoin="round"
          d="M4 6h16M4 10h16M4 14h10M4 18h6" />
        <rect x="14" y="12" width="6" height="8" rx="1" />
      </svg>
    ),
  },
  {
    title: "协同工作平台",
    desc: "多角色协作审核，国家、省级、机构三层联动任务分配与管理。",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-6 w-6">
        <circle cx="9" cy="7" r="3" />
        <path strokeLinecap="round" d="M3 20c0-3.3 2.7-5.5 6-5.5" />
        <circle cx="17" cy="10" r="2.5" />
        <path strokeLinecap="round" d="M13 20c0-2.8 1.8-4.5 4-4.5s4 1.7 4 4.5H13z" />
      </svg>
    ),
  },
  {
    title: "AI 智能辅助",
    desc: "大模型深度复核，为每条异常提供可解释的处置建议与依据。",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-6 w-6">
        <rect x="3" y="7" width="18" height="13" rx="2" />
        <path strokeLinecap="round" d="M8 7V5a4 4 0 0 1 8 0v2" />
        <circle cx="12" cy="13.5" r="2" />
        <path strokeLinecap="round" d="M12 15.5v2" />
      </svg>
    ),
  },
];

/* ─── 应用价值数据 ──────────────────────────────────────── */
const appValues = [
  {
    title: "提升数据质量",
    desc: "系统消除医保数据错误、缺失与重复问题，数据整体质量大幅提升。",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-7 w-7">
        <path strokeLinecap="round" strokeLinejoin="round"
          d="m2 18 7-7 4 4a12 12 0 0 1 5.8-5.5l2.7-1.2m0 0-6-2.3m6 2.3-2.3 6" />
      </svg>
    ),
  },
  {
    title: "增强监管效率",
    desc: "自动化流程替代人工核验，医保监管响应效率大幅提升，降本增效。",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-7 w-7">
        <path strokeLinecap="round" strokeLinejoin="round"
          d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
  },
  {
    title: "辅助医疗决策",
    desc: "高质量医疗数据为临床决策与医保政策分析提供坚实数据支撑。",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-7 w-7">
        <path strokeLinecap="round" strokeLinejoin="round"
          d="M12 21c-4.97-3.8-9-7.8-9-12a6 6 0 0 1 9-5.2A6 6 0 0 1 21 9c0 4.2-4.03 8.2-9 12z" />
      </svg>
    ),
  },
  {
    title: "推动产业发展",
    desc: "数据资产合规流通，激活医疗大数据核心价值，赋能健康产业升级。",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-7 w-7">
        <circle cx="12" cy="12" r="9" />
        <path strokeLinecap="round"
          d="M12 3a15 15 0 0 1 0 18M12 3a15 15 0 0 0 0 18M3 12h18" />
      </svg>
    ),
  },
];
