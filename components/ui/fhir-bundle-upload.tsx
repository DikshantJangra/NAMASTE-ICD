"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { useState, useEffect } from "react"
import { getToken } from "@/lib/client/auth"
import { useToast } from "@/hooks/use-toast"

export default function FhirBundleUpload({ bundleText }: { bundleText?: string }) {
  const { toast } = useToast()
  const [text, setText] = useState<string>("")

  useEffect(() => {
    if (bundleText) {
      setText(bundleText)
    }
  }, [bundleText])

  async function submit() {
    try {
      const parsed = JSON.parse(text)
      const r = await fetch("/api/fhir/bundle", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...(getToken() ? { Authorization: `Bearer ${getToken()}` } : {}),
        },
        body: JSON.stringify(parsed),
      })
      if (!r.ok) {
        throw new Error("Failed to validate bundle")
      }
      const j = await r.json()
      toast({
        title: "Bundle Validated",
        description: `Response: ${JSON.stringify(j)}`,
      })
    } catch (e: any) {
      toast({
        variant: "destructive",
        title: "Invalid JSON",
        description: "The provided text is not valid JSON.",
      })
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-pretty text-lg">FHIR Bundle Upload/Validate</CardTitle>
      </CardHeader>
      <CardContent className="space-y-2">
        <Textarea
          placeholder='Paste Bundle JSON here, e.g. {"resourceType":"Bundle","type":"collection","entry":[...] }'
          value={text}
          onChange={(e) => setText(e.target.value)}
          className="h-36"
          aria-label="FHIR Bundle JSON"
        />
        <div className="flex justify-end">
          <Button onClick={submit} className="bg-primary text-primary-foreground hover:opacity-90">
            Validate
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
