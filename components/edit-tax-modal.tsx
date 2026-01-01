"use client"

import { useState, useEffect } from "react"
import type { Tax, Country } from "@/types"
import { X, ChevronDown, MapPin } from "lucide-react"

interface EditTaxModalProps {
  tax: Tax | null
  countries: Country[]
  onClose: () => void
  onSave: (tax: Tax) => void
}

export function EditTaxModal({ tax, countries, onClose, onSave }: EditTaxModalProps) {
  const [entity, setEntity] = useState("")
  const [country, setCountry] = useState("")
  const [dropdownOpen, setDropdownOpen] = useState(false)

  useEffect(() => {
    if (tax) {
      setEntity(tax.entity)
      setCountry(tax.country)
    }
  }, [tax])

  const handleSave = () => {
    if (tax) {
      onSave({
        ...tax,
        entity,
        country,
      })
    }
  }

  if (!tax) return null

  return (
    <>
      {/* Backdrop */}
      <div className="fixed inset-0 bg-black/50 z-50" onClick={onClose} />

      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        <div
          className="bg-white rounded-lg shadow-xl w-full max-w-[470px] max-h-[90vh] overflow-y-auto"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="flex items-center justify-between px-4 sm:px-6 py-5 border-b border-[#E2E8F0]">
            <h2 className="text-lg font-semibold text-[#0F172A]">Edit Customer</h2>
            <button onClick={onClose} className="p-1 hover:bg-gray-100 rounded transition-colors">
              <X className="h-5 w-5 text-[#64748B]" />
            </button>
          </div>

          {/* Body */}
          <div className="px-4 sm:px-6 py-6 space-y-5">
            {/* Name Field */}
            <div className="space-y-2">
              <label htmlFor="name" className="block text-sm text-[#64748B]">
                Name <span className="text-red-500">*</span>
              </label>
              <input
                id="name"
                type="text"
                value={entity}
                onChange={(e) => setEntity(e.target.value)}
                className="w-full px-3 py-2 text-sm text-[#0F172A] border border-[#E2E8F0] rounded-md focus:outline-none focus:ring-2 focus:ring-[#5B5FED] focus:border-transparent"
                placeholder="Marco Huel"
              />
            </div>

            {/* Country Dropdown */}
            <div className="space-y-2">
              <label htmlFor="country" className="block text-sm text-[#64748B]">
                Country
              </label>
              <div className="relative">
                <button
                  onClick={() => setDropdownOpen(!dropdownOpen)}
                  className="flex items-center justify-between w-full px-3 py-2 text-sm text-[#0F172A] bg-white border border-[#E2E8F0] rounded-md hover:border-[#CBD5E1] transition-colors"
                >
                  <span>{country || "Select a country"}</span>
                  <ChevronDown className="h-4 w-4 text-[#64748B]" />
                </button>

                {dropdownOpen && (
                  <div className="mt-2 w-full bg-white border border-[#E2E8F0] rounded-lg shadow-lg max-h-[240px] overflow-y-auto">
                    {countries.map((c) => (
                      <div
                        key={c.id}
                        className="flex items-center justify-between px-4 py-2.5 hover:bg-[#F8FAFC] cursor-pointer transition-colors group"
                        onClick={() => {
                          setCountry(c.name)
                          setDropdownOpen(false)
                        }}
                      >
                        <div className="flex items-center gap-3">
                          <MapPin className={`h-4 w-4 ${country === c.name ? "text-[#5B5FED]" : "text-[#CBD5E1]"}`} />
                          <span className="text-sm text-[#0F172A]">{c.name}</span>
                        </div>
                        <MapPin className="h-3.5 w-3.5 text-[#5B5FED] opacity-0 group-hover:opacity-100 transition-opacity" />
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="flex justify-end gap-3 px-4 sm:px-6 py-4 border-t border-[#E2E8F0]">
            <button
              onClick={onClose}
              className="px-5 py-2 text-sm font-medium text-[#64748B] hover:bg-[#F8FAFC] rounded-md transition-colors"
            >
              Cancel
            </button>
            <button
              onClick={handleSave}
              className="px-6 py-2 text-sm font-medium text-white bg-[#5B5FED] hover:bg-[#4C4FD7] rounded-md transition-colors"
            >
              Save
            </button>
          </div>
        </div>
      </div>
    </>
  )
}