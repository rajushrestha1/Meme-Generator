import features from "../../../data/features";
import FeatureCard from "../ui/FeatureCard";

export default function Features() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-24">
      <div className="mb-16 text-center">
        <p className="mb-3 text-sm uppercase tracking-[0.3em] text-violet-400">
          Platform Features
        </p>

        <h2 className="text-4xl font-bold">
          Everything you need to go viral
        </h2>

        <p className="mx-auto mt-4 max-w-2xl text-white/50">
          Powerful AI tools for creators.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {features.map((feature, index) => (
          <FeatureCard
            key={index}
            title={feature.title}
            desc={feature.desc}
            color={feature.color}
          />
        ))}
      </div>
    </section>
  );
}