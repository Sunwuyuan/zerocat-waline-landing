import { WalineLiveDemo } from "@/components/waline-live-demo";

export function WalineExample() {
  return (
    <section id="demo" className="py-16 sm:py-24" aria-labelledby="demo-heading">
      <div className="mx-auto max-w-6xl px-6">
        <h2 id="demo-heading" className="mb-6 text-3xl font-semibold tracking-tight sm:text-4xl">
          试一试
        </h2>
        <WalineLiveDemo />
      </div>
    </section>
  );
}
