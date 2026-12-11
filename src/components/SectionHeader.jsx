export default function SectionHeader({ index, command, title, subtitle }) {
  return (
    <div className="mb-12">
      <p className="font-mono text-xs sm:text-sm tracking-widest uppercase text-terminal-cyan mb-2">
        <span className="text-terminal-green">{index}</span> // {command}
      </p>
      <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-3 text-gray-400 max-w-2xl text-sm sm:text-base">
          {subtitle}
        </p>
      )}
    </div>
  );
}
