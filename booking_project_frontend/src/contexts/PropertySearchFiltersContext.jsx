import { createContext, useEffect, useState } from 'react'

export const PropertySearchFiltersContext = createContext(null)

const STORAGE_KEY = 'earthbnb_search_filters'

const DEFAULT_FILTERS = {
        search: '',
        min_price: '',
        max_price: '',
        property_type: '',
        check_in_date: '',
        check_out_date: '',
        guests: '',
        status: '',
        page: 1,
}

function getStoredFilters() {
        try {
                const stored = JSON.parse(localStorage.getItem(STORAGE_KEY))
                return stored ? { ...DEFAULT_FILTERS, ...stored } : DEFAULT_FILTERS
        } catch {
                return DEFAULT_FILTERS
        }
}

export function PropertySearchFiltersProvider({ children }) {
        const [filters, setFilters] = useState(() => getStoredFilters())

        useEffect(() => {
                localStorage.setItem(STORAGE_KEY, JSON.stringify(filters))
        }, [filters])

        function updateFilters(newFilters) {
                setFilters((prev) => ({ ...prev, page: 1, ...newFilters }))
        }

        function setPage(page) {
                setFilters((prev) => ({ ...prev, page }))
        }

        function clearFilters() {
                setFilters(DEFAULT_FILTERS)
        }

        const value = {
                filters,
                updateFilters,
                setPage,
                clearFilters,
        }

        return <PropertySearchFiltersContext.Provider value={value}>{children}</PropertySearchFiltersContext.Provider>
}
