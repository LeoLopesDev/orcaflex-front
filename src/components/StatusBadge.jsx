import { STATUS_ORCAMENTO } from "../constants/statusOrcamento";

export function StatusBadge({ status }) {
  const s = STATUS_ORCAMENTO[status] ?? STATUS_ORCAMENTO.RASCUNHO;
  return (
    <span className={`inline-flex items-center gap-1.5 text-xs font-medium px-2 py-1 rounded ${s.bg} ${s.text}`}>
      <span className={`w-1.5 h-1.5 rounded-full ${s.dot}`} />
      {s.label}
    </span>
  );
}
