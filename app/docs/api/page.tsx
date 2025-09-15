import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

function CodeBlock({ code, lang }: { code: string; lang: string }) {
  return (
    <pre className={`language-${lang} overflow-auto rounded-md bg-muted p-4 text-sm`}>
      <code>{code}</code>
    </pre>
  );
}

export default function ApiDocsPage() {
  return (
    <main className="mx-auto max-w-4xl px-4 py-10 space-y-12">
      <header className="text-center">
        <h1 className="text-pretty text-4xl font-semibold">API Reference</h1>
        <p className="mt-2 leading-relaxed text-muted-foreground">
          Explore the NAMASTE-ICD API endpoints.
        </p>
      </header>

      <section>
        <Card>
          <CardHeader>
            <CardTitle>GET /api/health</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p>Returns the health status of the service.</p>
            <div>
              <h3 className="font-semibold">Request:</h3>
              <CodeBlock code={`curl http://localhost:3000/api/health`} lang="bash" />
            </div>
            <div>
              <h3 className="font-semibold">Response:</h3>
              <CodeBlock code={`{
  "status": "ok"
}`} lang="json" />
            </div>
          </CardContent>
        </Card>
      </section>

      <section>
        <Card>
          <CardHeader>
            <CardTitle>GET /api/terminology/search</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p>Search for NAMASTE concepts. Can optionally include ICD-11 suggestions.</p>
            <div>
              <h3 className="font-semibold">Query Parameters:</h3>
              <ul className="list-disc pl-6">
                <li>`q` (string, required): The search query.</li>
                <li>`includeIcd` (boolean, optional): Whether to include ICD-11 suggestions.</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold">Example 1: Search for a NAMASTE term</h3>
              <CodeBlock code={`curl "http://localhost:3000/api/terminology/search?q=Kasa"`} lang="bash" />
              <h3 className="font-semibold mt-4">Example 2: Search for a biomedical term with ICD-11 suggestions</h3>
              <CodeBlock code={`curl "http://localhost:3000/api/terminology/search?q=fever&includeIcd=1"`} lang="bash" />
            </div>
          </CardContent>
        </Card>
      </section>

      <section>
        <Card>
          <CardHeader>
            <CardTitle>POST /api/fhir/ValueSet/$expand</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p>Expand a FHIR ValueSet.</p>
            <div>
              <h3 className="font-semibold">Body Parameters:</h3>
              <ul className="list-disc pl-6">
                <li>`url` (string, required): The URL of the ValueSet to expand.</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold">Example 1: Expand the digestive ValueSet</h3>
              <CodeBlock code={`curl -X POST http://localhost:3000/api/fhir/ValueSet/$expand \
  -H "Content-Type: application/json" \
  -d '{
    "url": "http://example.org/ValueSet/digestive"
  }'`} lang="bash" />
              <h3 className="font-semibold mt-4">Example 2: Expand the respiratory ValueSet</h3>
              <CodeBlock code={`curl -X POST http://localhost:3000/api/fhir/ValueSet/$expand \
  -H "Content-Type: application/json" \
  -d '{
    "url": "http://example.org/ValueSet/respiratory"
  }'`} lang="bash" />
            </div>
          </CardContent>
        </Card>
      </section>

      <section>
        <Card>
          <CardHeader>
            <CardTitle>POST /api/fhir/ConceptMap/$translate</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p>Translate a concept from one system to another.</p>
            <div>
              <h3 className="font-semibold">Body Parameters:</h3>
              <ul className="list-disc pl-6">
                <li>`coding` (object, required): The coding to translate.</li>
                <li>`targetSystem` (string, required): The target system to translate to.</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold">Example 1: Translate a NAMASTE code to ICD-11</h3>
              <CodeBlock code={`curl -X POST http://localhost:3000/api/fhir/ConceptMap/$translate \
  -H "Content-Type: application/json" \
  -d '{
    "coding": { "system": "http://namaste.gov.in/CodeSystem", "code": "AYU-DIG-001" },
    "targetSystem": "http://id.who.int/icd/release/11/mms"
  }'`} lang="bash" />
              <h3 className="font-semibold mt-4">Example 2: Translate another NAMASTE code</h3>
              <CodeBlock code={`curl -X POST http://localhost:3000/api/fhir/ConceptMap/$translate \
  -H "Content-Type: application/json" \
  -d '{
    "coding": { "system": "http://namaste.gov.in/CodeSystem", "code": "AYU-RES-001" },
    "targetSystem": "http://id.who.int/icd/release/11/mms"
  }'`} lang="bash" />
            </div>
          </CardContent>
        </Card>
      </section>

      <section>
        <Card>
          <CardHeader>
            <CardTitle>POST /api/terminology/ingest</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p>Ingest NAMASTE concepts from a CSV file.</p>
            <div>
              <h3 className="font-semibold">Body Parameters:</h3>
              <ul className="list-disc pl-6">
                <li>`csv` (string, required): The CSV content to ingest.</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold">Request:</h3>
              <CodeBlock code={`curl -X POST http://localhost:3000/api/terminology/ingest \
  -H "Content-Type: application/json" \
  -d '{
    "csv": "code,display,definition\nAYU-GEN-001,Jwara,Fever"
  }'`} lang="bash" />
            </div>
          </CardContent>
        </Card>
      </section>

      <section>
        <Card>
          <CardHeader>
            <CardTitle>POST /api/fhir/bundle</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p>Validate a FHIR bundle.</p>
            <div>
              <h3 className="font-semibold">Body Parameters:</h3>
              <ul className="list-disc pl-6">
                <li>The FHIR bundle to validate.</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold">Request:</h3>
              <CodeBlock code={`curl -X POST http://localhost:3000/api/fhir/bundle \
  -H "Content-Type: application/json" \
  -d '{
    "resourceType": "Bundle",
    "type": "collection",
    "entry": [
      {
        "resource": {
          "resourceType": "Condition",
          "code": {
            "coding": [
              {
                "system": "http://namaste.gov.in/CodeSystem",
                "code": "AYU-DIG-001",
                "display": "Agnimandya"
              }
            ]
          }
        }
      }
    ]
  }'`} lang="bash" />
            </div>
          </CardContent>
        </Card>
      </section>

    </main>
  );
}