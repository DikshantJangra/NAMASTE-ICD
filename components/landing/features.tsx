export function Features() {
  const items = [
    { title: "Dual Coding", desc: "Map NAMASTE concepts to ICD-11." },
    { title: "FHIR Operations", desc: "Expand ValueSets and translate concepts." },
    { title: "CSV Ingestion", desc: "Load your own NAMASTE concepts." },
    { title: "Demo Ready", desc: "Explore the API with seeded data." },
  ];
  return (
    <section className="w-full">
      <div className="mx-auto max-w-5xl px-6 py-10 md:py-12">
        <div className="grid gap-6 md:grid-cols-2">
          {items.map((f) => (
            <div key={f.title} className="p-5">
              <h3 className="text-lg font-semibold">{f.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}