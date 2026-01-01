"use client"

import { useEffect, useState } from "react"
import { TaxTable } from "@/components/tax-table"
import type { Tax, Country } from "@/types"

const TAXES_API_URL = process.env.NEXT_PUBLIC_TAXES_API_URL!
const COUNTRIES_API_URL = process.env.NEXT_PUBLIC_COUNTRIES_API_URL!

export default function Home() {
  const [taxes, setTaxes] = useState<Tax[]>([])
  const [countries, setCountries] = useState<Country[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [taxesRes, countriesRes] = await Promise.all([
          fetch(TAXES_API_URL),
          fetch(COUNTRIES_API_URL),
        ])

        const taxesData = await taxesRes.json()
        const countriesData = await countriesRes.json()

        setTaxes(taxesData)
        setCountries(countriesData)
      } catch (error) {
        console.error(error)
      } finally {
        setLoading(false)
      }
    }

    fetchData()
  }, [])

  const handleUpdate = async (updatedTax: Tax) => {
    try {
      const response = await fetch(`${TAXES_API_URL}/${updatedTax.id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(updatedTax),
      })

      if (!response.ok) return

      const updated = await response.json()
      setTaxes((prev) =>
        prev.map((tax) => (tax.id === updated.id ? updated : tax))
      )
    } catch (error) {
      console.error(error)
    }
  }

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#FAFBFC]">
        <div className="text-lg text-[#64748B]">Loading...</div>
      </div>
    )
  }

  return (
    <main className="min-h-screen bg-[#FAFBFC] p-6 md:p-8 lg:p-12">
      <div className="mx-auto max-w-7xl">
        <TaxTable data={taxes} countries={countries} onUpdate={handleUpdate} />
      </div>
    </main>
  )
}
