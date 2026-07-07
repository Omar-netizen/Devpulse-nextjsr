export default function ErrorBanner({ message }: { message: React.ReactNode }) {
  return (
    <div
      className="flex items-start gap-3 bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-900 rounded-lg py-3.5 px-4 mb-5 text-left"
      role="alert"
    >
      <span
        className="shrink-0 w-5.5 h-5.5 rounded-full bg-red-100 dark:bg-red-900/50 text-red-600 dark:text-red-400 flex items-center justify-center text-sm font-bold"
      >
        !
      </span>

      <div>
        <p
          className="m-0 text-[13px] font-semibold text-red-800 dark:text-red-400 uppercase tracking-wider"
        >
          Partial load error
        </p>
        <p
          className="mt-1 mb-0 text-sm text-red-700 dark:text-red-300 leading-relaxed"
        >
          {message}
        </p>
      </div>
    </div>
  );
}
