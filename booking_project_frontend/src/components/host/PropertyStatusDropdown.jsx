import { useMutation, useQueryClient } from '@tanstack/react-query'
import { updateProperty } from '../../api/properties'

const STATUSES = ['draft', 'published', 'paused', 'archived']

const BADGE_COLORS = {
  draft: 'bg-amber-400/90 text-amber-950 border-none',
  published: 'bg-green-200 text-green-800 border-none',
  paused: 'bg-base-300 text-base-content border-none',
  archived: 'bg-neutral text-neutral-content border-none',
}

export default function PropertyStatusDropdown({ propertyId, status }) {
  const queryClient = useQueryClient()

  const { mutate, isPending } = useMutation({
    mutationFn: (newStatus) => updateProperty(propertyId, { status: newStatus }),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['host-properties'] }),
  })

  function handleSelect(newStatus) {
    document.activeElement?.blur()
    if (newStatus !== status) mutate(newStatus)
  }

  return (
    <div className="dropdown dropdown-end">
      <div
        tabIndex={0}
        role="button"
        className={`badge ${BADGE_COLORS[status] ?? 'badge-ghost'} capitalize font-medium px-3 py-3 gap-1 cursor-pointer`}
      >
        {isPending ? (
          <span className="loading loading-spinner loading-xs"></span>
        ) : (
          <>
            {status}
            <span className="text-[10px] opacity-70">▾</span>
          </>
        )}
      </div>
      <ul tabIndex={0} className="dropdown-content menu bg-base-100 rounded-box z-10 w-36 p-2 shadow border border-base-200">
        {STATUSES.map((option) => (
          <li key={option}>
            <button
              className={`capitalize ${option === status ? 'active' : ''}`}
              disabled={isPending}
              onClick={() => handleSelect(option)}
            >
              {option}
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}