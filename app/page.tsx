import { Hero } from "@/components/landing/hero";
import { Details } from "@/components/landing/details";
import Image from "next/image";
import Link from "next/link";

export default function HomePage() {
  return (
    <main className="mx-auto w-full max-w-5xl p-6">
      <Hero />
      <Details />

      <section className="mt-12">
        <div className="flex justify-center">
          <Image src="/working.svg" alt="Workflow" width={500} height={300} />
        </div>
        <div className="mt-8">
          <h2 className="text-2xl font-semibold text-center">How It Works — Detailed Workflow</h2>
          <div className="mt-6 space-y-4">
            <div>
              <h3 className="text-lg font-semibold">1. Search Concepts</h3>
              <p className="mt-1 text-muted-foreground">
                Users begin by searching for medical and health concepts from either the traditional Indian medicine terminology system (NAMASTE) or the globally recognized classification system (ICD-11 TM2). The service provides efficient and comprehensive search capabilities across both terminologies, allowing users to quickly find relevant terms from either system.
              </p>
            </div>
            <div>
              <h3 className="text-lg font-semibold">2. Map Concepts</h3>
              <p className="mt-1 text-muted-foreground">
                Once relevant concepts are identified, users create dual-coded mappings by linking a NAMASTE concept with its corresponding ICD-11 counterpart. This step enables interoperability by bridging traditional knowledge with modern medical classifications, ensuring that health data can be universally understood and exchanged.
              </p>
            </div>
            <div>
              <h3 className="text-lg font-semibold">3. Use FHIR-Based Endpoints</h3>
              <p className="mt-1 text-muted-foreground">
                The microservice exposes a set of FHIR (Fast Healthcare Interoperability Resources) compliant APIs, allowing developers and health IT systems to programmatically access mapped concepts. Users can query, retrieve, and utilize mapped terminologies and related value sets through standardized FHIR resources, which supports seamless integration into existing healthcare applications.
              </p>
            </div>
            <div>
              <h3 className="text-lg font-semibold">4. Validate FHIR Bundles</h3>
              <p className="mt-1 text-muted-foreground">
                To ensure data integrity and compliance, the service supports validation of FHIR bundles that include mapped terminology data. This step helps confirm that the exchanged or stored healthcare information adheres to FHIR standards, preventing errors and improving interoperability between systems.
              </p>
            </div>
          </div>
          <div className="mt-8 text-center">
            <Link href="/docs/getting-started" className="rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:opacity-90">
              Getting Started Docs
            </Link>
          </div>
        </div>
      </section>

      <footer className="mt-10 text-center text-xs text-muted-foreground">
        <Link href="/api/health" className="text-primary underline">
          Service Status
        </Link>
      </footer>
    </main>
  );
}
