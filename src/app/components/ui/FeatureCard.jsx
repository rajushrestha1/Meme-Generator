export default function FeatureCard({
  title,
  desc,
  color,
}) {
  return (
    <div className="rounded-2xl border border-white/10 bg-[#111118] p-6 transition hover:border-violet-500/40">
      <div
        className={`mb-5 flex h-12 w-12 items-center justify-center rounded-xl ${color}`}
      >
        ✨
      </div>

      <h3 className="mb-3 text-lg font-semibold">
        {title}
      </h3>

      <p className="text-sm leading-7 text-white/45">
        {desc}
      </p>
    </div>
  );
}