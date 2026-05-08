export default function PricingCard({
  name,
  price,
  desc,
  features,
  featured,
}) {
  return (
    <div
      className={`rounded-2xl border bg-[#111118] p-6 ${
        featured
          ? "border-violet-500"
          : "border-white/10"
      }`}
    >
      <h3 className="text-lg font-semibold">
        {name}
      </h3>

      <div className="mt-4 text-4xl font-bold">
        {price}
      </div>

      <p className="mt-3 text-sm text-white/40">
        {desc}
      </p>

      <ul className="mt-6 space-y-3">
        {features.map((feature, i) => (
          <li
            key={i}
            className="flex items-center gap-3 text-sm text-white/60"
          >
            <span className="h-2 w-2 rounded-full bg-violet-500" />
            {feature}
          </li>
        ))}
      </ul>
    </div>
  );
}