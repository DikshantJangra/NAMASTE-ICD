import type React from "react";
import Link from "next/link";

export const metadata = {
  title: "Documentation | NAMASTE -ICD",
};

function Code({ children }: { children: React.ReactNode }) {
  return (
    <pre className="mt-3 overflow-auto rounded-md border border-border bg-muted p-4 text-sm leading-relaxed">
      <code>{children}</code>
    </pre>
  );
}

export default function DocsPage() {
  return (
    <main className="w-full bg-background text-foreground">
      <div className="mx-auto max-w-6xl px-6 py-10 md:py-12">
        <article className="min-w-0 flex-1">
          <header className="mb-6">
            <h1 className="text-pretty text-3xl font-semibold tracking-tight md:text-4xl">Documentation</h1>
            <p className="mt-2 max-w-2xl text-balance text-muted-foreground">
              A comprehensive guide to the platform and its API.
            </p>
          </header>

          <section id="overview" className="scroll-mt-24">
            <h2 className="text-2xl font-semibold">Overview</h2>
            <p className="mt-2 leading-relaxed">
              This terminology microservice bridges AYUSH NAMASTE concepts with WHO ICD-11 TM2 via FHIR R4 patterns. It provides a robust API for searching, mapping, and validating medical terminologies.
            </p>
          </section>

          <section id="quickstart" className="mt-10 scroll-mt-24">
            <h2 className="text-2xl font-semibold">Quickstart</h2>
            <ol className="mt-2 list-decimal space-y-2 pl-6 text-sm leading-relaxed">
              <li>Visit the <Link href="/demo" className="text-primary underline">Live Demo</Link> page.</li>
              <li>Try searching for terms like "Agnimandya" or "headache" in the Dual Terminology Search.</li>
              <li>Observe the suggested ICD-11 mappings.</li>
              <li>Experiment with the API Playground to expand ValueSets or translate concepts.</li>
            </ol>
          </section>

          <section id="step-by-step-guide" className="mt-10 scroll-mt-24">
            <h2 className="text-2xl font-semibold">Step-by-Step Guide</h2>
            <ol className="mt-2 list-decimal space-y-4 pl-6 leading-relaxed">
              <li>
                <strong>Search a NAMASTE concept:</strong>
                <Code>{`GET /api/terminology/search?q=Jwara`}</Code>
                <p className="mt-1 text-muted-foreground">This will return NAMASTE concepts related to "Jwara" (Fever).</p>
              </li>
              <li>
                <strong>See ICD-11 suggestions:</strong>
                <Code>{`GET /api/terminology/search?q=cough&includeIcd=1`}</Code>
                <p className="mt-1 text-muted-foreground">This will return NAMASTE concepts related to "cough" along with ICD-11 suggestions.</p>
              </li>
              <li>
                <strong>Expand a ValueSet:</strong>
                <Code>{`POST /api/fhir/ValueSet/$expand\nContent-Type: application/json\n\n{\n  "url": "http://example.org/ValueSet/respiratory"\n}`}</Code>
                <p className="mt-1 text-muted-foreground">This expands the ValueSet for respiratory concepts.</p>
              </li>
              <li>
                <strong>Translate a code via ConceptMap:</strong>
                <Code>{`POST /api/fhir/ConceptMap/$translate\nContent-Type: application/json\n\n{\n  "coding": { "system": "http://namaste.gov.in/CodeSystem", "code": "AYU-RES-001" },\n  "targetSystem": "http://id.who.int/icd/release/11/mms"\n}`}</Code>
                <p className="mt-1 text-muted-foreground">This translates the NAMASTE code "AYU-RES-001" (Kasa) to its ICD-11 equivalent.</p>
              </li>
              <li>
                <strong>Ingest NAMASTE CSV:</strong>
                <Code>{`POST /api/terminology/ingest\nContent-Type: application/json\n\n{\n  "csv": "code,display,definition\\nAYU-NEW-001,New Concept,A newly added concept"\n}`}</Code>
                <p className="mt-1 text-muted-foreground">Ingest new NAMASTE concepts from a CSV string.</p>
              </li>
              <li>
                <strong>Validate a FHIR Bundle:</strong>
                <Code>{`POST /api/fhir/bundle\nContent-Type: application/json\n\n{\n  "resourceType": "Bundle",\n  "type": "collection",\n  "entry": [\n    {\n      "resource": {\n        "resourceType": "Condition",\n        "code": {\n          "coding": [\n            {\n              "system": "http://namaste.gov.in/CodeSystem",\n              "code": "AYU-DIG-001",\n              "display": "Agnimandya"\n            }\n          ]\n        }\n      }\n    }\n  ]\n}`}</Code>
                <p className="mt-1 text-muted-foreground">Validate a FHIR Bundle containing a Condition resource with a NAMASTE code.</p>
              </li>
            </ol>
          </section>

          <section id="api" className="mt-10 scroll-mt-24">
            <h2 className="text-2xl font-semibold">API Reference</h2>
            <p className="mt-2 leading-relaxed">
              For a complete list of API endpoints and detailed examples, please refer to the <Link href="/docs/api" className="text-primary underline">API Reference page</Link>.
            </p>
          </section>

          <section id="authentication" className="mt-10 scroll-mt-24">
            <h2 className="text-2xl font-semibold">Authentication</h2>
            <p className="mt-2 leading-relaxed">
              Endpoints are open for demo purposes. For write operations (ingest, bundle), JWT authentication can be enabled.
            </p>
          </section>

        </article>
      </div>
    </main>
  );
}