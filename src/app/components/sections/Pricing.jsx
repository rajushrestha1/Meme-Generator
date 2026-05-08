import pricing from "../../../data/pricing";
import PricingCard from "../ui/PricingCard";

export default function Pricing() {
  return (
    <section className="mx-auto max-w-7xl px-6 pb-24">
      <div className="mb-16 text-center">
        <p className="mb-3 text-sm uppercase tracking-[0.3em] text-violet-400">
          Pricing
        </p>

        <h2 className="text-4xl font-bold">
          Simple pricing
        </h2>
      </div>

      <div className="grid gap-6 lg:grid-cols-4">
        {pricing.map((plan, index) => (
          <PricingCard
            key={index}
            {...plan}
          />
        ))}
      </div>
    </section>
  );
}