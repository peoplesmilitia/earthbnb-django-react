import { useMutation, useQueryClient } from '@tanstack/react-query'
import { updateProperty } from '../../api/properties'

const STATUSES = ['draft', 'published', 'archived']

const BADGE_COLORS = {
  draft: 'badge-warning',
  published: 'badge-success',
  archived: 'badge-neutral',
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
        className={`badge ${BADGE_COLORS[status] ?? 'badge-ghost'} gap-1 cursor-pointer`}
      >
        {isPending ? <span className="loading loading-spinner loading-xs"></span> : status}
      </div>
      <ul tabIndex={0} className="dropdown-content menu bg-base-100 rounded-box z-10 w-36 p-2 shadow">
        {STATUSES.map((option) => (
          <li key={option}>
            <button
              className={option === status ? 'active' : ''}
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