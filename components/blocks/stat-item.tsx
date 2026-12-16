export interface StatItemProps {
  value: string;
  label: string;
}

export function StatItem({ value, label }: StatItemProps) {
  return (
    <div className="border-l-2 border-electric-blue/40 pl-6">
      <span className="block font-numeric text-5xl font-semibold text-chrome md:text-6xl">
        {value}
      </span>
      <span className="mt-1 block text-sm uppercase tracking-wider text-metallic-dim">
        {label}
      </span>
    </div>
  );
}
