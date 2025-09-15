import TerminologyDemo from "@/components/terminology-demo";
import AuthPanel from "@/components/ui/auth-panel";
import ApiPlayground from "@/components/ui/api-playground";

export default function DemoPage() {
  return (
    <main className="mx-auto w-full max-w-5xl p-6">
      <section className="mb-8">
        <h2 className="text-2xl font-semibold mb-4">How to Use the Live Demo</h2>
        <div className="space-y-4 text-muted-foreground">
          <div className="p-4 border rounded-lg">
            <h3 className="font-semibold text-lg mb-2">1. Search and Map Concepts</h3>
            <p>
              Use the "Dual Search" panel to find NAMASTE and ICD-11 concepts.
              You can type a term in the search box or click on one of the examples like "Agnimandya", "Kasa", or "headache".
              The results will show the NAMASTE concept and suggested ICD-11 mappings.
              Click the "Add" button to add a concept to the "Problem List".
            </p>
            <h4 className="font-semibold mt-4">Example Searches:</h4>
            <ul className="list-disc pl-6">
              <li>Search for "Jwara" to see its mapping to "Fever".</li>
              <li>Search for "cough" to see the corresponding NAMASTE concept "Kasa".</li>
            </ul>
          </div>
          <div className="p-4 border rounded-lg">
            <h3 className="font-semibold text-lg mb-2">2. Use the API Playground</h3>
            <p>
              The "API Playground" allows you to directly interact with the FHIR APIs.
            </p>
            <h4 className="font-semibold mt-4">Translate Example:</h4>
            <p>
              To translate the NAMASTE code for "Kasa" (AYU-RES-001) to ICD-11, enter the following details in the "ConceptMap $translate" section and click "Translate":
            </p>
            <ul className="list-disc pl-6">
              <li>Source system: `http://namaste.gov.in/CodeSystem`</li>
              <li>Source code: `AYU-RES-001`</li>
              <li>Target system: `http://id.who.int/icd/release/11/mms`</li>
            </ul>
            <h4 className="font-semibold mt-4">Expand Example:</h4>
            <p>
              To expand the ValueSet for respiratory concepts, enter the following URL in the "ValueSet $expand" section and click "Expand":
            </p>
            <ul className="list-disc pl-6">
              <li>ValueSet URL: `http://example.org/ValueSet/respiratory`</li>
            </ul>
          </div>
          <div className="p-4 border rounded-lg">
            <h3 className="font-semibold text-lg mb-2">3. Authentication (Optional)</h3>
            <p>
              The "ABHA OAuth (Demo)" panel allows you to get a demo JWT token.
              Click the "Login (demo)" button to get a token. This token will be automatically used by the API Playground for authenticated requests.
            </p>
          </div>
        </div>
      </section>

      <section id="demo" className="mt-8">
        <h2 className="mb-3 text-xl font-semibold">Live Demo</h2>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <AuthPanel />
          <ApiPlayground />
        </div>

        <div className="mt-6">
          <TerminologyDemo />
        </div>
      </section>
    </main>
  );
}