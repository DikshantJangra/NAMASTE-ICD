import Link from "next/link";

export default function AboutPage() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-10 space-y-8">
      <h1 className="text-pretty text-4xl font-semibold text-center">About NAMASTE-ICD</h1>

      <section>
        <h2 className="text-2xl font-semibold">Our Mission</h2>
        <p className="mt-2 leading-relaxed text-muted-foreground">
          Our mission is to bridge the gap between traditional and modern medicine by providing a seamless, interoperable terminology service. We aim to empower healthcare professionals, researchers, and developers to integrate traditional Indian medicine (AYUSH NAMASTE) with the globally recognized ICD-11 classification system.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-semibold">The Problem</h2>
        <p className="mt-2 leading-relaxed text-muted-foreground">
          Traditional and modern medical systems often operate in silos, with different terminologies and classification systems. This lack of interoperability hinders data exchange, research, and the integration of traditional medicine into mainstream healthcare.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-semibold">Our Solution</h2>
        <p className="mt-2 leading-relaxed text-muted-foreground">
          NAMASTE-ICD provides a FHIR-based microservice that acts as a bridge between the NAMASTE and ICD-11 terminologies. By offering a standardized API for mapping and translating concepts, we enable seamless data exchange and promote the use of a unified medical vocabulary.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-semibold">Key Features</h2>
        <ul className="mt-2 list-disc space-y-2 pl-6">
          <li><strong>Concept Mapping:</strong> Create and manage mappings between NAMASTE and ICD-11 concepts.</li>
          <li><strong>FHIR-Compliant API:</strong> Utilize a robust, standards-based API for terminology operations.</li>
          <li><strong>ValueSet Expansion:</strong> Expand and filter FHIR ValueSets.</li>
          <li><strong>Concept Translation:</strong> Translate concepts between different terminology systems.</li>
          <li><strong>CSV Ingestion:</strong> Easily load your own NAMASTE concepts into the service.</li>
          <li><strong>FHIR Bundle Validation:</strong> Ensure the integrity and compliance of your FHIR data.</li>
        </ul>
      </section>

      <section>
        <h2 className="text-2xl font-semibold">Who Is This For?</h2>
        <ul className="mt-2 list-disc space-y-2 pl-6">
          <li><strong>Developers:</strong> Integrate terminology services into your healthcare applications.</li>
          <li><strong>Healthcare Professionals:</strong> Bridge the gap between traditional and modern medical terminologies.</li>
          <li><strong>Researchers:</strong> Analyze and process data from different medical systems.</li>
        </ul>
      </section>

      <section>
        <h2 className="text-2xl font-semibold">Technology Stack</h2>
        <ul className="mt-2 list-disc space-y-2 pl-6">
          <li>Next.js</li>
          <li>React</li>
          <li>Tailwind CSS</li>
          <li>FHIR</li>
        </ul>
      </section>

      <section className="text-center">
        <h2 className="text-2xl font-semibold">Get Started</h2>
        <p className="mt-2 leading-relaxed text-muted-foreground">
          Ready to dive in? Explore our live demo or read the documentation to get started.
        </p>
        <div className="mt-4 flex justify-center gap-4">
          <Link href="/demo" className="rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:opacity-90">
            Live Demo
          </Link>
          <Link href="/docs" className="rounded-md border border-border px-4 py-2 text-sm font-medium hover:bg-accent hover:text-accent-foreground">
            Documentation
          </Link>
        </div>
      </section>
    </main>
  );
}
