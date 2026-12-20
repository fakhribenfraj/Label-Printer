import "./vertical.css";
import { load } from "../../lib/store.ts";
import { getStore, freshOrder } from "../../lib/converty.ts";
import { toLabel } from "../../lib/label.ts";
import { templates, defaultTemplate } from "../../lib/templates/index.tsx";
import type { ConvertyApiOrder } from "../../lib/converty.ts";
import type { LabelData } from "../../lib/label.ts";

export const dynamic = "force-dynamic";

interface PrintProps {
  searchParams: Promise<{ ids?: string; id?: string; t?: string } | null>;
}

export default async function Print({ searchParams }: PrintProps) {
  const sp = await searchParams;
  const ids = (sp?.ids ?? (sp?.id || "")).split(",").filter(Boolean);
  const tpl = templates[sp?.t ?? defaultTemplate] ?? templates[defaultTemplate];
  const Layout = tpl.Component;
  const [cache, store] = await Promise.all([
    load<Record<string, ConvertyApiOrder>>("orders", {}),
    getStore(),
  ]);
  const orders = await Promise.all(
    ids.map((id) => freshOrder(id, cache[id] ?? null)),
  );
  const labels = orders
    .filter((o): o is ConvertyApiOrder => o !== null)
    .map((o) => toLabel(o, store));
  return (
    <>
      {labels.map((d: LabelData, i: number) => (
        <Layout key={d.code || i} {...d} />
      ))}
      <script
        dangerouslySetInnerHTML={{
          __html: "onload=()=>setTimeout(()=>print(),400)",
        }}
      />
    </>
  );
}
