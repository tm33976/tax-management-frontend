"use client"

import { useState, useEffect } from "react"
import { TaxTable } from "@/components/tax-table"
import type { Tax, Country } from "@/types"

export default function Home() {
  const [taxes, setTaxes] = useState<Tax[]>([])
  const [countries, setCountries] = useState<Country[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [taxesRes, countriesRes] = await Promise.all([
          fetch("https://685013d7e7c42cfd17974a33.mockapi.io/taxes"),
          fetch("https://685013d7e7c42cfd17974a33.mockapi.io/countries"),
        ])

        const taxesData = await taxesRes.json()
        const countriesData = await countriesRes.json()

        setTaxes(taxesData)
        setCountries(countriesData)
      } catch (error) {
        console.error("Error fetching data:", error)
      } finally {
        setLoading(false)
      }
    }

    fetchData()
  }, [])

  const handleUpdate = async (updatedTax: Tax) => {
    try {
      const response = await fetch(`https://685013d7e7c42cfd17974a33.mockapi.io/taxes/${updatedTax.id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(updatedTax),
      })

      if (response.ok) {
        const updated = await response.json()
        setTaxes(taxes.map((tax) => (tax.id === updated.id ? updated : tax)))
      }
    } catch (error) {
      console.error("Error updating tax:", error)
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-[#FAFBFC]">
        <div className="text-lg text-[#64748B]">Loading...</div>
      </div>
    )
  }

  return (
    <main className="min-h-screen bg-[#FAFBFC] p-6 md:p-8 lg:p-12">
      <div className="max-w-7xl mx-auto">
        <TaxTable data={taxes} countries={countries} onUpdate={handleUpdate} />
      </div>
    </main>
  )
}