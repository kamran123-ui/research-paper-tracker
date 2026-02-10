"use client";
import { useEffect, useState } from "react";
import {
  FunnelChart,
  Funnel,
  LabelList,
  ScatterChart,
  Scatter,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  BarChart,
  Bar,
  Legend,
  ResponsiveContainer,
} from "recharts";

export default function AnalyticsPage() {
  const [data, setData] = useState(null);

  useEffect(() => {
    fetch("/api/analytics")
      .then((res) => res.json())
      .then(setData);
  }, []);

  if (!data) return <p className="p-6">Loading analytics...</p>;

  const stages = data.funnel.map((f) => f.stage);

  return (
    <main className="p-4 md:p-6 max-w-7xl mx-auto space-y-8">
      <h1 className="text-3xl font-bold">📊 Reading Analytics</h1>

      {/* Summary Cards */}
      <section className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-white p-4 shadow rounded">
          <p className="text-sm text-gray-500">Total Papers</p>
          <p className="text-2xl font-bold">{data.scatter.length}</p>
        </div>

        <div className="bg-white p-4 shadow rounded">
          <p className="text-sm text-gray-500">Completion Rate</p>
          <p className="text-2xl font-bold">
            {(data.summary.completionRate * 100).toFixed(0)}%
          </p>
        </div>

        {data.summary.avgCitationsPerDomain.slice(0, 2).map((d) => (
          <div key={d.domain} className="bg-white p-4 shadow rounded">
            <p className="text-sm text-gray-500">{d.domain} Avg Citations</p>
            <p className="text-2xl font-bold">{d.avg}</p>
          </div>
        ))}
      </section>

      {/* Funnel Chart */}
      <section className="bg-white p-4 shadow rounded">
        <h2 className="font-semibold mb-2">📉 Reading Funnel</h2>
        <div className="w-full h-[300px]">
          <ResponsiveContainer>
            <FunnelChart>
              <Tooltip />
              <Funnel dataKey="count" data={data.funnel} isAnimationActive>
                <LabelList position="right" fill="#000" stroke="none" dataKey="stage" />
              </Funnel>
            </FunnelChart>
          </ResponsiveContainer>
        </div>
      </section>

      {/* Scatter Plot */}
      <section className="bg-white p-4 shadow rounded">
        <h2 className="font-semibold mb-2">📈 Citations vs Impact</h2>
        <div className="w-full h-[300px]">
          <ResponsiveContainer>
            <ScatterChart>
              <CartesianGrid />
              <XAxis type="number" dataKey="citations" name="Citations" />
              <YAxis
                type="category"
                dataKey="impact"
                name="Impact"
                allowDuplicatedCategory={false}
              />
              <Tooltip cursor={{ strokeDasharray: "3 3" }} />
              <Scatter data={data.scatter} fill="#000" />
            </ScatterChart>
          </ResponsiveContainer>
        </div>
      </section>

      {/* Stacked Bar Chart */}
      <section className="bg-white p-4 shadow rounded">
        <h2 className="font-semibold mb-2">📊 Papers by Domain & Stage</h2>
        <div className="w-full h-[350px]">
          <ResponsiveContainer>
            <BarChart data={data.stacked}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="domain" />
              <YAxis />
              <Tooltip />
              <Legend />
              {stages.map((stage, i) => (
                <Bar key={stage} dataKey={stage} stackId="a" />
              ))}
            </BarChart>
          </ResponsiveContainer>
        </div>
      </section>

      {/* Summary Tables */}
      <section className="bg-white p-4 shadow rounded space-y-3">
        <h2 className="font-semibold">📋 Summary</h2>

        <div>
          <p className="font-medium mb-1">Papers by Reading Stage</p>
          <ul className="text-sm grid grid-cols-1 sm:grid-cols-2 gap-1">
            {data.summary.byStage.map((s) => (
              <li key={s.stage}>
                {s.stage}: {s.count}
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="font-medium mb-1">Avg Citations per Domain</p>
          <ul className="text-sm grid grid-cols-1 sm:grid-cols-2 gap-1">
            {data.summary.avgCitationsPerDomain.map((d) => (
              <li key={d.domain}>
                {d.domain}: {d.avg}
              </li>
            ))}
          </ul>
        </div>
      </section>
    </main>
  );
}
