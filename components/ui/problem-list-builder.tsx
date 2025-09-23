"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { useState } from "react"
import type { ProblemItem } from "../terminology-demo"
import { useToast } from "@/hooks/use-toast"

export default function ProblemListBuilder({
  problems,
  onRemove,
  onExport,
}: {
  problems: ProblemItem[]
  onRemove: (code: string, system: string) => void
  onExport: (bundle: any) => void
}) {
  const { toast } = useToast()

  function exportBundle() {
    const bundle = {
      resourceType: "Bundle",
      type: "collection",
      entry: problems.map((p) => ({
        resource: {
          resourceType: "Condition",
          code: {
            coding: [{ system: p.system, code: p.code, display: p.display }],
            text: p.display,
          },
        },
      })),
    }
    onExport(bundle)
    toast({
      title: "Bundle Generated",
      description: "The FHIR bundle has been generated and is ready for validation.",
    })
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-pretty text-lg">Problem List Builder</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <ul className="divide-y rounded-md border">
          {problems.length === 0 && <li className="p-3 text-sm text-muted-foreground">No problems added yet.</li>}
          {problems.map((p) => (
            <li key={`${p.system}:${p.code}`} className="flex items-start justify-between gap-2 p-2">
              <div>
                <div className="text-sm font-medium">{p.display || p.code}</div>
                <div className="text-xs text-muted-foreground break-words">
                  {p.system} • {p.code}
                </div>
                {p.mapped && p.mapped.length > 0 && (
                  <div className="mt-1 text-xs">
                    Dual-coded: {p.mapped.map((m) => `${m.display || m.code}`).join(", ")}
                  </div>
                )}
              </div>
              <Button variant="secondary" onClick={() => onRemove(p.code, p.system)}>
                Remove
              </Button>
            </li>
          ))}
        </ul>
        <div className="flex items-center justify-between">
          <Button onClick={exportBundle} disabled={problems.length === 0} className="bg-primary text-primary-foreground hover:opacity-90">
            Export as FHIR Bundle
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
