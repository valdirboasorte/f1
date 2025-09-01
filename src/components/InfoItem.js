
export function InfoItem({ rotulo, valor }) {
  return (
    <div className="flex items-center justify-between bg-white rounded-xl p-2 border shadow-sm">
      <div className="text-slate-500 text-xs">{rotulo}</div>
      <div className="text-sm font-medium">{String(valor ?? "—")}</div>
    </div>
  );
}
