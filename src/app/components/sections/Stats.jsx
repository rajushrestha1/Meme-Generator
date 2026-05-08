
const stats = [
  ["2.4M", "Memes generated"],
  ["48K", "Active creators"],
  ["320+", "Templates"],
  ["99.9%", "Uptime SLA"],
];

export default function Stats() {
  return (
    <section className="border-y border-white/10">
      <div className="mx-auto grid max-w-7xl grid-cols-2 md:grid-cols-4">
        {stats.map((item, index) => (
          <div
            key={index}
            className="border-white/10 p-8 text-center md:border-r"
          >
            <h2 className="text-3xl font-bold">
              {item[0]}
            </h2>

            <p className="mt-2 text-sm text-white/40">
              {item[1]}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}