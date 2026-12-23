/* Tanıtım sürümünde gösterilen bilgi şeridi; DEMO_MODU kapalıyken görünmez */
import { Info } from "lucide-react";
import { DEMO_MESAJI, DEMO_MODU } from "@/lib/demo";

export default function DemoNotu({
  children = DEMO_MESAJI,
  className = "",
}: {
  children?: React.ReactNode;
  className?: string;
}) {
  if (!DEMO_MODU) return null;
  return (
    <p
      role="note"
      className={`flex items-center gap-2.5 rounded-xl border border-secondary-200 bg-secondary-50 px-4 py-2.5 text-sm text-primary-800 ${className}`}
    >
      <Info size={16} className="shrink-0 text-secondary-700" aria-hidden="true" />
      <span>{children}</span>
    </p>
  );
}
