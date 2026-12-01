export function Card({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`rounded-2xl bg-white shadow-sm border border-zinc-200 overflow-hidden ${className}`}
    >
      {children}
    </div>
  );
}
