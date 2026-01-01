"use client"

import { useReactTable, getCoreRowModel, flexRender, type ColumnDef } from "@tanstack/react-table"
import { useState, useMemo } from "react"
import type { Tax, Country } from "@/types"
import { ChevronDown, Filter, Edit2, MapPin } from "lucide-react"
import { EditTaxModal } from "./edit-tax-modal"

interface TaxTableProps {
  data: Tax[]
  countries: Country[]
  onUpdate: (tax: Tax) => void
}

const formatDate = (dateString: string): string => {
  const date = new Date(dateString)
  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]
  const month = months[date.getMonth()]
  const day = date.getDate()
  const year = date.getFullYear()
  return `${month} ${day}, ${year}`
}

export function TaxTable({ data, countries, onUpdate }: TaxTableProps) {
  const [editingTax, setEditingTax] = useState<Tax | null>(null)
  const [openDropdowns, setOpenDropdowns] = useState<Record<string, boolean>>({})
  const [filterOpen, setFilterOpen] = useState(false)
  const [selectedFilters, setSelectedFilters] = useState<string[]>([])

  const toggleDropdown = (rowId: string) => {
    setOpenDropdowns((prev) => ({ ...prev, [rowId]: !prev[rowId] }))
  }

  const handleCountryChange = (tax: Tax, newCountry: string) => {
    onUpdate({ ...tax, country: newCountry })
    setOpenDropdowns({})
  }

  const filteredData = useMemo(() => {
    if (selectedFilters.length === 0) return data
    return data.filter((item) => selectedFilters.includes(item.country))
  }, [data, selectedFilters])

  const toggleFilter = (country: string) => {
    setSelectedFilters((prev) => (prev.includes(country) ? prev.filter((c) => c !== country) : [...prev, country]))
  }

  const resetFilters = () => {
    setSelectedFilters([])
  }

  const columns = useMemo<ColumnDef<Tax>[]>(
    () => [
      {
        accessorKey: "entity",
        header: () => <div className="text-left text-sm font-normal text-[#64748B]">Entity</div>,
        cell: ({ row }) => <div className="text-sm font-normal text-[#5B5FED] truncate">{row.getValue("entity")}</div>,
      },
      {
        accessorKey: "gender",
        header: () => <div className="text-left text-sm font-normal text-[#64748B]">Gender</div>,
        cell: ({ row }) => {
          const gender = row.getValue("gender") as string
          return (
            <span
              className={`inline-flex items-center px-2 sm:px-3 py-1 rounded-md text-xs font-medium whitespace-nowrap ${
                gender === "Male" ? "bg-[#FEE2E2] text-[#DC2626]" : "bg-[#DBEAFE] text-[#2563EB]"
              }`}
            >
              {gender}
            </span>
          )
        },
      },
      {
        accessorKey: "requestDate",
        header: () => <div className="text-left text-sm font-normal text-[#64748B]">Request date</div>,
        cell: ({ row }) => (
          <div className="text-sm font-normal text-[#0F172A] whitespace-nowrap">
            {formatDate(row.getValue("requestDate"))}
          </div>
        ),
      },
      {
        accessorKey: "country",
        header: () => (
          <div className="flex items-center justify-between text-left text-sm font-normal text-[#64748B]">
            <span>Country</span>
            <button
              onClick={() => setFilterOpen(!filterOpen)}
              className="ml-2 p-1 hover:bg-gray-100 rounded transition-colors"
            >
              <Filter className="h-4 w-4 text-[#5B5FED]" />
            </button>
          </div>
        ),
        cell: ({ row }) => {
          const isOpen = openDropdowns[row.id]
          return (
            <div className="relative">
              <button
                onClick={() => toggleDropdown(row.id)}
                className="flex items-center justify-between w-full sm:w-[140px] px-3 py-2 text-sm text-[#0F172A] bg-white border border-[#E2E8F0] rounded-md hover:border-[#CBD5E1] transition-colors"
              >
                <span className="truncate">{row.getValue("country")}</span>
                <ChevronDown className="h-4 w-4 text-[#64748B] flex-shrink-0 ml-2" />
              </button>

              {isOpen && (
                <>
                  <div className="fixed inset-0 z-40 sm:hidden" onClick={() => setOpenDropdowns({})} />
                  <div className="absolute z-50 top-full mt-1 left-0 sm:left-auto w-full sm:w-[200px] bg-white border border-[#E2E8F0] rounded-lg shadow-lg max-h-[240px] overflow-y-auto">
                    {countries.map((country) => (
                      <div
                        key={country.id}
                        className="flex items-center justify-between px-4 py-2.5 hover:bg-[#F8FAFC] cursor-pointer transition-colors group"
                        onClick={() => handleCountryChange(row.original, country.name)}
                      >
                        <div className="flex items-center gap-3">
                          <MapPin
                            className={`h-4 w-4 flex-shrink-0 ${
                              row.getValue("country") === country.name ? "text-[#5B5FED]" : "text-[#CBD5E1]"
                            }`}
                          />
                          <span className="text-sm text-[#0F172A]">{country.name}</span>
                        </div>
                        <MapPin className="h-3.5 w-3.5 text-[#5B5FED] opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0" />
                      </div>
                    ))}
                  </div>
                </>
              )}
            </div>
          )
        },
      },
      {
        id: "actions",
        header: () => <div className="w-10" />,
        cell: ({ row }) => (
          <button
            onClick={() => setEditingTax(row.original)}
            className="p-1.5 hover:bg-gray-100 rounded transition-colors"
          >
            <Edit2 className="h-4 w-4 text-[#64748B]" />
            <span className="sr-only">Edit</span>
          </button>
        ),
      },
    ],
    [countries, openDropdowns],
  )

  const table = useReactTable({
    data: filteredData,
    columns,
    getCoreRowModel: getCoreRowModel(),
  })

  return (
    <>
      <div className="relative bg-white rounded-lg border border-[#E2E8F0] overflow-hidden">
        {filterOpen && (
          <>
            <div className="fixed inset-0 z-30" onClick={() => setFilterOpen(false)} />
            <div className="absolute right-2 sm:right-4 top-12 z-40 w-[200px] bg-white border border-[#E2E8F0] rounded-lg shadow-lg">
              <div className="p-2 overflow-y-auto max-h-[240px]">
                {countries.map((country) => (
                  <label
                    key={country.id}
                    className="flex items-center gap-3 px-3 py-2.5 hover:bg-[#F8FAFC] rounded cursor-pointer transition-colors"
                  >
                    <input
                      type="checkbox"
                      checked={selectedFilters.includes(country.name)}
                      onChange={() => toggleFilter(country.name)}
                      className="w-4 h-4 rounded border-[#CBD5E1] text-[#5B5FED] focus:ring-[#5B5FED]"
                    />
                    <span className="text-sm text-[#0F172A]">{country.name}</span>
                  </label>
                ))}
              </div>
              {selectedFilters.length > 0 && (
                <div className="border-t border-[#E2E8F0] p-2 bg-white">
                  <button
                    onClick={resetFilters}
                    className="w-full px-3 py-2 text-sm font-medium text-[#5B5FED] hover:bg-[#F8FAFC] rounded transition-colors"
                  >
                    Reset Filters
                  </button>
                </div>
              )}
            </div>
          </>
        )}

        <div className="overflow-x-auto">
          <table className="w-full min-w-[640px]">
            <thead className="border-b border-[#E2E8F0]">
              {table.getHeaderGroups().map((headerGroup) => (
                <tr key={headerGroup.id}>
                  {headerGroup.headers.map((header) => (
                    <th key={header.id} className="px-3 sm:px-6 py-4 text-left font-normal">
                      {header.isPlaceholder ? null : flexRender(header.column.columnDef.header, header.getContext())}
                    </th>
                  ))}
                </tr>
              ))}
            </thead>
            <tbody>
              {table.getRowModel().rows.length === 0 ? (
                <tr>
                  <td colSpan={columns.length} className="px-3 sm:px-6 py-12 text-center">
                    <div className="text-sm text-[#64748B]">No matching records found</div>
                    {selectedFilters.length > 0 && (
                      <button onClick={resetFilters} className="mt-2 text-sm text-[#5B5FED] hover:underline">
                        Clear filters
                      </button>
                    )}
                  </td>
                </tr>
              ) : (
                table.getRowModel().rows.map((row, index) => (
                  <tr
                    key={row.id}
                    className={`border-b border-[#F1F5F9] last:border-b-0 hover:bg-[#FAFBFC] transition-colors`}
                  >
                    {row.getVisibleCells().map((cell) => (
                      <td key={cell.id} className="px-3 sm:px-6 py-4">
                        {flexRender(cell.column.columnDef.cell, cell.getContext())}
                      </td>
                    ))}
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      <EditTaxModal
        tax={editingTax}
        countries={countries}
        onClose={() => setEditingTax(null)}
        onSave={(updatedTax) => {
          onUpdate(updatedTax)
          setEditingTax(null)
        }}
      />
    </>
  )
}