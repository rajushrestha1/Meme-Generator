export default function Button({
  children,
  variant,
}) {
  return (
    <button
      className={`rounded-xl px-7 py-3 font-medium transition ${
        variant === "secondary"
          ? "border border-white/10 bg-white/5 hover:bg-white/10"
          : "bg-violet-600 hover:bg-violet-700"
      }`}
    >
      {children}
    </button>
  );
}