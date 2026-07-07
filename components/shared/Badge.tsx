export default function Badge({ text }: { text: React.ReactNode }) {
  return (
    <span
      className="inline-flex items-center px-3 py-1.5 rounded-full bg-blue-500/15 text-slate-900 dark:text-slate-100 text-sm font-semibold"
    >
      {text}
    </span>
  );
}
