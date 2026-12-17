import { useState } from 'react'
import MainLayout from '../components/layout/MainLayout'
import SearchPropertiesForm from '../components/forms/SearchPropertiesForm'
import PropertyPriceFilter from '../components/forms/filters/PropertyPriceFilter'
import PropertyTypeFilter from '../components/forms/filters/PropertyTypeFilter'
import SearchResults from '../components/property/SearchResults'
import PropertyMap from '../components/property/PropertyMap'

const VIEWS = [
  { value: 'list', label: 'List' },
  { value: 'map', label: 'Map' },
]

export default function HomePage() {
  const [view, setView] = useState('list')

  const sidebar = (
    <div className="flex flex-col gap-6">
      <h2 className="text-lg font-semibold">Filters</h2>
      <PropertyPriceFilter />
      <PropertyTypeFilter />
    </div>
  )

  return (
    <MainLayout sidebar={sidebar}>
      <div className="flex flex-col gap-6 p-4 md:p-6">
        <SearchPropertiesForm />
        <div className="flex justify-end">
          <div className="join" role="group" aria-label="Results view">
            {VIEWS.map((option) => (
              <button
                key={option.value}
                type="button"
                className={`join-item btn btn-sm ${
                  view === option.value
                    ? 'bg-green-600 hover:bg-green-700 text-white border-green-600'
                    : 'btn-outline'
                }`}
                aria-pressed={view === option.value}
                onClick={() => setView(option.value)}
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>
        {view === 'map' ? <PropertyMap /> : <SearchResults />}
      </div>
    </MainLayout>
  )
}
