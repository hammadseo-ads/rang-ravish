import Icon from "./Icon";

const FEATURES = [
  { icon: "handmade", title: "Handmade to order", text: "Crafted by hand" },
  { icon: "bloom", title: "Made with love", text: "One-of-a-kind pieces" },
  { icon: "gift", title: "Gift-ready", text: "Wrapped with care" },
  { icon: "exchange", title: "Easy exchange", text: "Hassle-free returns" },
];

export default function FeatureBar() {
  return (
    <section className="border-y border-rose-100 bg-blush">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-x-4 gap-y-6 px-4 py-6 sm:px-6 sm:py-7 lg:grid-cols-4 lg:px-8">
        {FEATURES.map((f) => (
          <div key={f.title} className="flex items-center gap-3">
            <Icon name={f.icon} size={48} />
            <div>
              <p className="text-sm font-semibold leading-tight text-ink">
                {f.title}
              </p>
              <p className="text-xs text-ink-soft">{f.text}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
