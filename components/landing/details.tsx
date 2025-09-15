import { Check, Search, Map, Code, Upload, Play } from 'lucide-react';

export function Details() {
  const features = [
    { title: "Concept Mapping", desc: "Map NAMASTE concepts to ICD-11.", icon: <Check /> },
    { title: "FHIR Procedures", desc: "Expand ValueSets and translate concepts.", icon: <Code /> },
    { title: "Data Loading", desc: "Load your own NAMASTE concepts.", icon: <Upload /> },
    { title: "Try It Now", desc: "Explore the API with seeded data.", icon: <Play /> },
  ];

  const steps = [
    { step: "1", title: "Search", desc: "Find NAMASTE or ICD-11 concepts." },
    { step: "2", title: "Map", desc: "Create dual-coded entries." },
    { step: "3", title: "Use FHIR", desc: "Utilize FHIR-based endpoints." },
    { step: "4", title: "Validate", desc: "Validate FHIR Bundles." },
  ];

  return (
    <section className="w-full">
      <div className="mx-auto max-w-5xl px-6 py-10 md:py-12">
        <div>
          <h2 className="text-2xl font-semibold text-center">Features</h2>
          <div className="mt-6 grid gap-6 md:grid-cols-4">
            {features.map((f) => (
              <div key={f.title} className="p-5 border rounded-lg">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary text-primary-foreground">
                  {f.icon}
                </div>
                <h3 className="mt-4 text-lg font-semibold">{f.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="mt-12">
          <h2 className="text-2xl font-semibold text-center">How it works</h2>
          <div className="mt-6 grid gap-6 md:grid-cols-4">
            {steps.map((s) => (
              <div key={s.step} className="p-5">
                <div className="flex items-center justify-center">
                  <div className="flex h-9 w-9 items-center justify-center rounded-full bg-primary text-primary-foreground text-sm font-semibold">
                    {s.step}
                  </div>
                </div>
                <h3 className="mt-4 text-base font-medium text-center">{s.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground text-center">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}