export default function GlassCard({ children, className = "" }) {
  return (
    <div
      className={`terminal-card min-w-0 rounded-2xl p-6 text-gray-100 ${className}`}
    >
      {children}
    </div>
  );
}
