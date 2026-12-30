import type { ProjectVisualType } from '../data/portfolio';

interface ProjectMockupProps {
  type: ProjectVisualType;
  alt: string;
}

function BrowserFrame({
  title,
  tag,
  children,
}: {
  title: string;
  tag: string;
  children: React.ReactNode;
}) {
  return (
    <div className="preserve-dark relative overflow-hidden rounded-2xl border border-white/[0.09] bg-[#0b0b12] shadow-2xl shadow-black/50 transition-all duration-500 ease-out group-hover:-translate-y-1.5 group-hover:border-violet-400/35 group-hover:shadow-[0_24px_70px_rgba(109,40,217,0.16)]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 right-0 h-44 w-44 rounded-full bg-violet-600/10 opacity-0 blur-[60px] transition-opacity duration-500 group-hover:opacity-100"
      />
      <div className="relative flex items-center justify-between border-b border-white/[0.07] bg-white/[0.02] px-4 py-3">
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/12" />
          <span className="h-2.5 w-2.5 rounded-full bg-violet-400/50" />
          <span className="ml-2 font-mono text-[11px] text-zinc-400">{title}</span>
        </div>
        <span className="font-mono text-[10px] uppercase tracking-wider text-violet-300/80">
          {tag}
        </span>
      </div>
      <div className="p-4 sm:p-5">{children}</div>
    </div>
  );
}

export function ProjectMockup({ type, alt }: ProjectMockupProps) {
  return (
    <div role="img" aria-label={alt} className="group select-none">
      {type === 'real-estate-crm' && (
        <BrowserFrame title="crm-workspace / pipeline" tag="Demo Preview">
          <div className="grid grid-cols-12 gap-3">
            <div className="col-span-4 space-y-2 border-r border-white/[0.06] pr-3 sm:col-span-3">
              {['Overview', 'Leads', 'Properties', 'Team', 'Reports'].map((item, idx) => (
                <div
                  key={item}
                  className={`rounded-lg px-2.5 py-2 text-[11px] font-medium ${
                    idx === 1
                      ? 'bg-violet-500/18 text-violet-200'
                      : 'text-zinc-500'
                  }`}
                >
                  {item}
                </div>
              ))}
            </div>
            <div className="col-span-8 space-y-3 sm:col-span-9">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-white">Lead &amp; Property Pipeline</span>
                <span className="rounded-full border border-violet-400/30 bg-violet-500/10 px-2 py-0.5 font-mono text-[10px] text-violet-300">
                  CRM Flow
                </span>
              </div>
              <div className="grid grid-cols-3 gap-2">
                {['New Inquiries', 'Site Visits', 'Closed'].map((stage, i) => (
                  <div key={stage} className="rounded-lg border border-white/[0.06] bg-white/[0.02] p-2.5">
                    <p className="text-[10px] text-zinc-500">{stage}</p>
                    <div className="mt-2 space-y-1.5">
                      <div className="h-1.5 w-full rounded bg-white/10" />
                      <div className={`h-1.5 rounded ${i === 2 ? 'w-3/4 bg-emerald-400/50' : 'w-2/3 bg-violet-400/45'}`} />
                    </div>
                  </div>
                ))}
              </div>
              <div className="space-y-2 rounded-lg border border-white/[0.06] bg-[#08080e] p-3">
                {[
                  ['Oakwood Residency', 'Lead Follow-up', 'Assigned'],
                  ['Crestview Towers', 'Site Visit', 'Scheduled'],
                  ['Meridian Enclave', 'Listing Active', 'Verified'],
                ].map(([prop, status, owner]) => (
                  <div key={prop} className="flex items-center justify-between text-[11px]">
                    <span className="text-zinc-200">{prop}</span>
                    <span className="hidden text-zinc-500 sm:inline">{status}</span>
                    <span className="font-mono text-[10px] text-violet-300">{owner}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </BrowserFrame>
      )}

      {type === 'fintech' && (
        <BrowserFrame title="fintech-app / dashboard" tag="Demo Preview">
          <div className="grid gap-4 sm:grid-cols-12">
            <div className="space-y-3 sm:col-span-8">
              <div className="rounded-xl border border-violet-400/20 bg-gradient-to-br from-violet-950/50 via-[#11101d] to-[#0a0a12] p-4">
                <p className="font-mono text-[10px] uppercase tracking-wider text-violet-300/80">
                  Financial Interface
                </p>
                <p className="mt-1 text-lg font-semibold text-white">Account Overview</p>
                <div className="mt-4 flex h-16 items-end gap-2">
                  {[38, 52, 46, 68, 60, 82, 74, 92].map((h, i) => (
                    <div
                      key={i}
                      className="flex-1 rounded-t bg-gradient-to-t from-violet-600/35 to-violet-300/75"
                      style={{ height: `${h}%` }}
                    />
                  ))}
                </div>
              </div>
              <div className="grid grid-cols-2 gap-2.5 text-[11px]">
                <div className="rounded-lg border border-white/[0.06] bg-white/[0.02] p-3">
                  <span className="text-zinc-500">Auth State</span>
                  <p className="mt-1 font-medium text-emerald-300">Session Protected</p>
                </div>
                <div className="rounded-lg border border-white/[0.06] bg-white/[0.02] p-3">
                  <span className="text-zinc-500">Layout</span>
                  <p className="mt-1 font-medium text-zinc-200">Mobile Responsive</p>
                </div>
              </div>
            </div>
            <div className="flex flex-col justify-between rounded-xl border border-white/[0.08] bg-[#08080e] p-3 sm:col-span-4">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10px] text-zinc-400">Mobile</span>
                <span className="h-1.5 w-6 rounded-full bg-white/15" />
              </div>
              <div className="my-4 space-y-2">
                <div className="h-2 w-3/4 rounded bg-violet-400/40" />
                <div className="h-8 rounded-lg border border-white/[0.07] bg-white/[0.03]" />
                <div className="h-8 rounded-lg border border-white/[0.07] bg-white/[0.03]" />
              </div>
              <div className="rounded-lg bg-violet-500/25 py-2 text-center font-mono text-[10px] text-violet-200">
                Sign In Flow
              </div>
            </div>
          </div>
        </BrowserFrame>
      )}

      {type === 'nexusops' && (
        <BrowserFrame title="nexusops-ai / enterprise-ops" tag="Open Source">
          <div className="space-y-3">
            <div className="rounded-xl border border-violet-400/25 bg-violet-500/[0.06] p-3.5">
              <div className="flex items-center justify-between">
                <p className="font-mono text-[10px] uppercase tracking-wider text-violet-300">
                  RAG AI Assistant · pgvector
                </p>
                <span className="rounded-full bg-emerald-500/15 px-2 py-0.5 font-mono text-[9px] text-emerald-300">
                  Cited [1][2]
                </span>
              </div>
              <p className="mt-1.5 font-mono text-xs text-zinc-200">
                &gt; Summarize IT asset &amp; compliance policy approvals pending Q4...
              </p>
            </div>
            <div className="grid grid-cols-3 gap-2.5 text-[11px]">
              {[
                ['01 · Approvals', 'Multi-tier chain'],
                ['02 · Assets', 'IT & expenses'],
                ['03 · Queues', 'Redis · BullMQ'],
              ].map(([step, detail], i) => (
                <div key={step} className="rounded-lg border border-white/[0.07] bg-[#08080e] p-3">
                  <p className={`font-mono text-[10px] ${i === 2 ? 'text-emerald-300' : 'text-violet-300'}`}>
                    {step}
                  </p>
                  <p className="mt-1.5 text-zinc-300">{detail}</p>
                </div>
              ))}
            </div>
            <div className="flex items-center justify-between rounded-lg border border-white/[0.06] bg-white/[0.02] px-3.5 py-2.5 font-mono text-[11px] text-zinc-400">
              <span>express-5 · prisma · postgres-16</span>
              <span className="text-violet-300">Enterprise Ready</span>
            </div>
          </div>
        </BrowserFrame>
      )}

      {type === 'electrostock' && (
        <BrowserFrame title="electrostock / warehouses-erp" tag="Live · Open Source">
          <div className="space-y-3">
            <div className="grid grid-cols-3 gap-2.5 text-[11px]">
              {[
                ['Warehouses', 'Multi-Site', 'text-violet-300'],
                ['Orders', 'PO & Sales', 'text-emerald-300'],
                ['Audit Logs', 'Tracked', 'text-zinc-200'],
              ].map(([label, val, color]) => (
                <div key={label} className="rounded-lg border border-white/[0.07] bg-[#08080e] p-3">
                  <p className="text-[10px] text-zinc-500">{label}</p>
                  <p className={`mt-1 font-mono text-xs font-medium ${color}`}>{val}</p>
                </div>
              ))}
            </div>
            <div className="space-y-2 rounded-lg border border-white/[0.06] bg-[#08080e] p-3">
              {[
                ['Stock Transfers', 'Warehouse A → B', 'Synced'],
                ['Purchase Orders', 'Suppliers & SKUs', 'Approved'],
                ['Workforce ERP', 'Attendance · Shifts · Tasks', 'Active'],
              ].map(([name, meta, status]) => (
                <div key={name} className="flex items-center justify-between text-[11px]">
                  <span className="font-medium text-zinc-200">{name}</span>
                  <span className="hidden text-zinc-500 sm:inline">{meta}</span>
                  <span className="rounded-full bg-violet-500/15 px-2 py-0.5 font-mono text-[10px] text-violet-300">
                    {status}
                  </span>
                </div>
              ))}
            </div>
            <div className="flex items-center justify-between rounded-lg border border-white/[0.06] bg-white/[0.02] px-3.5 py-2 font-mono text-[10px] text-zinc-400">
              <span>react · vite · express · prisma · mysql-8</span>
              <span className="text-emerald-300">Docker Ready</span>
            </div>
          </div>
        </BrowserFrame>
      )}

      {type === 'apiwatch' && (
        <BrowserFrame title="apiwatch / command-center" tag="Open Source">
          <div className="space-y-3">
            <div className="flex items-center justify-between border-b border-white/[0.06] pb-3">
              <div>
                <p className="text-xs font-semibold text-white">Multi-Region Probes &amp; SLO Budgets</p>
                <p className="font-mono text-[10px] text-zinc-500">OTel Logs · Traces · Metrics · RLS</p>
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/25 bg-emerald-500/10 px-2.5 py-1 font-mono text-[10px] text-emerald-300">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                Status Live
              </span>
            </div>
            <div className="space-y-2">
              {[
                ['GET /api/health', '200 OK', 'bar-ok'],
                ['POST /otel/v1/traces', 'Ingested', 'bar-ok'],
                ['SLO Error Budget', 'Latency Watch', 'bar-warn'],
              ].map(([route, state, kind]) => (
                <div
                  key={route}
                  className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-white/[0.06] bg-[#08080e] px-3 py-2.5 font-mono text-[11px]"
                >
                  <span className="text-zinc-200">{route}</span>
                  <div className="flex items-center gap-1">
                    {Array.from({ length: 12 }).map((_, i) => (
                      <span
                        key={i}
                        className={`h-3.5 w-1 rounded-sm ${
                          kind === 'bar-warn' && i === 9
                            ? 'bg-amber-400/75'
                            : 'bg-emerald-400/60'
                        }`}
                      />
                    ))}
                  </div>
                  <span className={kind === 'bar-warn' ? 'text-amber-300' : 'text-emerald-300'}>
                    {state}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </BrowserFrame>
      )}

      {type === 'teamsync' && (
        <BrowserFrame title="teamsync / employees" tag="Spring Boot">
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-white">Role-Based Workspace</span>
              <span className="font-mono text-[10px] text-violet-300">JWT Secured</span>
            </div>
            <div className="grid grid-cols-3 gap-2 text-center text-[11px]">
              {['Directory', 'Tasks', 'Attendance'].map((tab, i) => (
                <div
                  key={tab}
                  className={`rounded-lg border px-2 py-2 ${
                    i === 0
                      ? 'border-violet-400/30 bg-violet-500/12 text-violet-200'
                      : 'border-white/[0.06] bg-white/[0.02] text-zinc-400'
                  }`}
                >
                  {tab}
                </div>
              ))}
            </div>
            <div className="space-y-2 rounded-lg border border-white/[0.06] bg-[#08080e] p-3 text-[11px]">
              {['Admin Dashboard', 'Manager Task View', 'Employee Attendance'].map((item) => (
                <div key={item} className="flex items-center justify-between">
                  <span className="text-zinc-300">{item}</span>
                  <span className="h-1.5 w-16 rounded-full bg-violet-400/35" />
                </div>
              ))}
            </div>
          </div>
        </BrowserFrame>
      )}

      {type === 'eshop' && (
        <BrowserFrame title="e-shop / storefront" tag="MERN Stack">
          <div className="space-y-3">
            <div className="grid grid-cols-3 gap-2.5">
              {['Item One', 'Item Two', 'Item Three'].map((item, i) => (
                <div key={item} className="rounded-lg border border-white/[0.07] bg-white/[0.02] p-2.5">
                  <div
                    className={`h-14 rounded-md ${
                      i === 0
                        ? 'bg-gradient-to-br from-violet-500/30 to-indigo-500/15'
                        : i === 1
                          ? 'bg-gradient-to-br from-zinc-700/40 to-zinc-900/60'
                          : 'bg-gradient-to-br from-indigo-500/25 to-violet-900/30'
                    }`}
                  />
                  <p className="mt-2 text-[11px] font-medium text-zinc-200">{item}</p>
                  <div className="mt-1 h-1.5 w-1/2 rounded bg-white/15" />
                </div>
              ))}
            </div>
            <div className="flex items-center justify-between rounded-lg border border-white/[0.06] bg-[#08080e] px-3 py-2 text-[11px]">
              <span className="text-zinc-400">Cart &amp; Checkout Integration</span>
              <span className="font-mono text-violet-300">Payment Ready</span>
            </div>
          </div>
        </BrowserFrame>
      )}

      {type === 'pizza-store' && (
        <BrowserFrame title="pizza-store / menu" tag="Full-Stack">
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-white">Interactive Menu &amp; Builder</span>
              <span className="font-mono text-[10px] text-violet-300">Cart Sync</span>
            </div>
            <div className="grid grid-cols-2 gap-2.5 text-[11px]">
              <div className="rounded-lg border border-white/[0.07] bg-[#08080e] p-3">
                <p className="font-medium text-zinc-200">Crust &amp; Size</p>
                <div className="mt-2 flex gap-1.5">
                  <span className="rounded border border-violet-400/40 bg-violet-500/15 px-2 py-0.5 text-[10px] text-violet-200">
                    Medium
                  </span>
                  <span className="rounded border border-white/10 px-2 py-0.5 text-[10px] text-zinc-500">
                    Large
                  </span>
                </div>
              </div>
              <div className="rounded-lg border border-white/[0.07] bg-[#08080e] p-3">
                <p className="font-medium text-zinc-200">Toppings</p>
                <div className="mt-2 space-y-1">
                  <div className="h-1.5 w-3/4 rounded bg-violet-400/40" />
                  <div className="h-1.5 w-1/2 rounded bg-white/15" />
                </div>
              </div>
            </div>
            <div className="rounded-lg bg-white/[0.04] px-3 py-2 text-center font-mono text-[10px] text-zinc-300">
              Responsive Ordering · Database Integration
            </div>
          </div>
        </BrowserFrame>
      )}
    </div>
  );
}
