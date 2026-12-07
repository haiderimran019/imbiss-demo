import type { Metadata } from "next";
import { OWNER_STATS as S } from "@/data/owner-stats";
import { formatRs } from "@/lib/utils";

export const metadata: Metadata = { title: "Owner view" };

const TILE = ["bg-teal-deep text-cream", "bg-ink text-cream", "bg-cheese text-ink", "bg-chipotle text-paper"];

function Bars({ rows }: { rows: { label: string; value: number }[] }) {
  const max = Math.max(...rows.map((r) => r.value));
  return (
    <ul className="space-y-3">
      {rows.map((r) => (
        <li key={r.label}>
          <div className="mb-1 flex justify-between text-sm">
            <span className="font-semibold">{r.label}</span>
            <span className="tabular-nums text-ink/75">{r.value}</span>
          </div>
          <div className="h-3 rounded-full bg-ink/10">
            <div className="h-3 rounded-full bg-teal-dark" style={{ width: `${(r.value / max) * 100}%` }} />
          </div>
        </li>
      ))}
    </ul>
  );
}

function Card({ title, children, className = "" }: { title: string; children: React.ReactNode; className?: string }) {
  return (
    <section className={`rounded-3xl border border-ink/10 bg-paper p-5 text-ink shadow-sm ${className}`}>
      <h2 className="mb-4 font-display text-xl font-bold">{title}</h2>
      {children}
    </section>
  );
}

export default function OwnerPage() {
  const kpis = [
    { label: "Orders today", value: String(S.ordersToday) },
    { label: "Revenue today", value: formatRs(S.revenueToday) },
    { label: "Avg. order", value: formatRs(S.avgOrderValue) },
    { label: "Repeat customers", value: `${Math.round(S.repeatCustomerRate * 100)}%` },
  ];

  return (
    <div className="mx-auto max-w-6xl px-4 pb-16 pt-8">
      <div className="mb-6 flex flex-wrap items-center gap-3">
        <h1 className="font-display text-4xl font-bold">Owner view</h1>
        <span className="rounded-full bg-cheese px-3 py-1 text-sm font-bold text-ink">Sample data</span>
      </div>
      <p className="mb-6 max-w-2xl text-ink/70">
        What the owner dashboard could look like once orders come through the site. Every number on this page is made up for the demo.
      </p>

      <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
        {kpis.map((k, i) => (
          <div key={k.label} className={`rounded-3xl p-4 ${TILE[i % TILE.length]}`}>
            <p className="text-xs font-semibold uppercase tracking-wider opacity-80">{k.label}</p>
            <p className="mt-1 font-display text-2xl font-bold md:text-3xl">{k.value}</p>
          </div>
        ))}
      </div>

      <div className="mt-5 grid gap-5 md:grid-cols-2">
        <Card title="Orders by branch">
          <Bars rows={S.byBranch.map((b) => ({ label: b.name, value: b.orders }))} />
          <div className="mt-6">
            <Bars rows={S.byType.map((b) => ({ label: b.name, value: b.orders }))} />
          </div>
        </Card>

        <Card title="Top items today">
          <ol className="space-y-2">
            {S.topItems.map((it, i) => (
              <li key={it.name} className="flex items-center gap-3">
                <span className="grid h-8 w-8 place-items-center rounded-full bg-ink font-bold text-cream">{i + 1}</span>
                <span className="flex-1 font-semibold">{it.name}</span>
                <span className="tabular-nums text-ink/75">{it.qty} sold</span>
              </li>
            ))}
          </ol>
        </Card>

        <Card title="Busiest hours">
          <Bars rows={S.busiestHours.map((h) => ({ label: h.hour, value: h.orders }))} />
        </Card>

        <Card title="Repeat customers">
          <p className="mb-3 text-sm text-ink/75">{S.newClubMembers} new Imbiss Club members today</p>
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-ink/15 text-ink/75">
                <th className="py-2 font-semibold">Customer</th>
                <th className="py-2 font-semibold">Visits</th>
                <th className="py-2 font-semibold">Usual order</th>
              </tr>
            </thead>
            <tbody>
              {S.repeatCustomers.map((c) => (
                <tr key={c.name} className="border-b border-ink/10 last:border-0">
                  <td className="py-2 font-semibold">{c.name}</td>
                  <td className="py-2 tabular-nums">{c.visits}</td>
                  <td className="py-2">{c.favourite}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>
      </div>
    </div>
  );
}
