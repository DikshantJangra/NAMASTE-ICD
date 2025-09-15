"use client"

import useSWR, { useSWRConfig } from "swr"
import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { cn } from "@/lib/utils"
import { getToken } from "@/lib/client/auth"
import { useToast } from "@/hooks/use-toast"

const fetcher = async (url: string) => {
  const r = await fetch(url, { headers: getToken() ? { Authorization: `Bearer ${getToken()}` } : {} })
  if (!r.ok) {
    throw new Error("Failed to fetch data")
  }
  return r.json()
}

type Item = {
  system: string
  code: string
  display?: string
  mapped?: { code: string; display?: string }[]
  suggestions?: { code: string; display?: string }[]
}

type Props = {
  onAdd: (item: Item) => void
}

const exampleTerms = ["Agnimandya", "Kasa", "Jwara", "headache", "cough", "fever"]

export default function DualSearch({ onAdd }: Props) {
  const { toast } = useToast()
  const [q, setQ] = useState("Kasa")
  const [includeIcd, setIncludeIcd] = useState(true)
  const key = q ? `/api/terminology/search?q=${encodeURIComponent(q)}${includeIcd ? "&includeIcd=1" : ""}` : null
  const { data, error, isLoading } = useSWR(key, fetcher)
  const { mutate } = useSWRConfig()

  useEffect(() => {
    if (error) {
      toast({
        variant: "destructive",
        title: "Error",
        description: "Could not fetch search results. Please try again.",
      })
    }
  }, [error, toast])

  const items: Item[] =
    data?.items?.map((it: any) => ({
      system: it.system,
      code: it.code,
      display: it.display,
      mapped: it.mapped as { code: string; display?: string }[] | undefined,
      suggestions: it.suggestions as { code: string; display?: string }[] | undefined,
    })) || []

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-pretty text-lg">Dual Terminology Search</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex flex-col gap-2 md:flex-row md:items-center">
          <div className="flex grow items-center gap-2">
            <Input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search NAMASTE, Ayurveda, Siddha, Unani, or biomedical term"
              aria-label="Search terminology"
            />
            <Button type="button" onClick={() => key && mutate(key)} className="bg-primary text-primary-foreground hover:opacity-90">
              Search
            </Button>
          </div>
          <label className="flex items-center gap-2 text-sm text-foreground">
            <input
              type="checkbox"
              checked={includeIcd}
              onChange={(e) => setIncludeIcd(e.target.checked)}
              aria-label="Include ICD-11 suggestions"
            />
            Include ICD‑11 suggestions
          </label>
        </div>

        <div className="text-sm text-muted-foreground">
          Try an example:
          {exampleTerms.map((term) => (
            <Button key={term} variant="link" className="p-1" onClick={() => setQ(term)}>
              {term}
            </Button>
          ))}
        </div>

        <div className="rounded-md border">
          <div className="grid grid-cols-12 bg-muted p-2 text-sm font-medium text-muted-foreground">
            <div className="col-span-5">Source (e.g., NAMASTE)</div>
            <div className="col-span-5">ICD-11 TM2 Mapping</div>
            <div className="col-span-2 text-right">Actions</div>
          </div>
          <ul className="divide-y">
            {isLoading && <li className="p-3 text-sm text-muted-foreground">Loading…</li>}
            {error && <li className="p-3 text-sm text-destructive">Error loading results.</li>}
            {!isLoading && !error && items.length === 0 && <li className="p-3 text-sm text-muted-foreground">No results</li>}
            {items.map((it) => (
              <li key={`${it.system}:${it.code}`} className="grid grid-cols-12 items-start gap-2 p-2">
                <div className="col-span-5">
                  <div className="text-sm font-medium">{it.display || it.code}</div>
                  <div className="break-words text-xs text-muted-foreground">
                    {it.system} • {it.code}
                  </div>
                </div>
                <div className="col-span-5 space-y-1">
                  {it.mapped && it.mapped.length > 0 ? (
                    <ul className="space-y-1">
                      {it.mapped.map((m) => (
                        <li key={m.code} className="text-sm">
                          <span className="font-medium">{m.display || m.code}</span>
                          <span className="ml-2 text-xs text-muted-foreground">ICD-11 TM2 • {m.code}</span>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <div className="text-sm text-muted-foreground">No mapping available</div>
                  )}

                  {includeIcd &&
                    (!it.mapped || it.mapped.length === 0) &&
                    it.suggestions &&
                    it.suggestions.length > 0 && (
                      <div className="rounded-md bg-card p-2">
                        <div className="text-xs font-medium text-muted-foreground">ICD‑11 suggestions</div>
                        <ul className="mt-1 list-inside list-disc space-y-1">
                          {it.suggestions.slice(0, 3).map((s) => (
                            <li key={s.code} className="text-xs">
                              <span className="font-medium">{s.display || s.code}</span>
                              <span className="ml-2 text-muted-foreground">{s.code}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                </div>
                <div className="col-span-2 flex justify-end">
                  <Button
                    variant="secondary"
                    className={cn("text-foreground")}
                    onClick={() => onAdd(it)}
                    aria-label={`Add ${it.code} to problem list`}
                  >
                    Add
                  </Button>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </CardContent>
    </Card>
  )
}
