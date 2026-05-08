import Button from "../ui/Button";

export default function Hero() {
  return (
    <section className="mx-auto max-w-5xl px-6 py-24 text-center">
      <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-violet-500/20 bg-violet-500/10 px-4 py-2 text-sm text-violet-300">
        <span className="h-2 w-2 rounded-full bg-violet-400" />
        AI-powered meme platform
      </div>

      <h1 className="mx-auto max-w-4xl text-5xl font-bold leading-tight tracking-tight md:text-7xl">
        Create{" "}
        <span className="text-violet-500">
          viral memes
        </span>{" "}
        with AI
      </h1>

      <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-white/50">
        Generate, automate, and publish memes across all social platforms.
      </p>

      <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
        <Button>Open Editor</Button>

        <Button variant="secondary">
          View Dashboard
        </Button>
      </div>
    </section>
  );
}