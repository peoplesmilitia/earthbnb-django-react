import useProperties from '../../hooks/useProperties'
import PropertyForm from './PropertyForm'

const PROPERTY_TYPES = [
  { value: 'apartment', label: 'Apartment' },
  { value: 'house', label: 'House' },
  { value: 'condo', label: 'Condo' },
  { value: 'cabin', label: 'Cabin' },
  { value: 'villa', label: 'Villa' },
  { value: 'townhouse', label: 'Townhouse' },
  { value: 'cottage', label: 'Cottage' },
  { value: 'studio', label: 'Studio' },
  { value: 'room', label: 'Room' },
  { value: 'other', label: 'Other' },
]

const STATUSES = [
  { value: 'draft', label: 'Draft' },
  { value: 'published', label: 'Published' },
  { value: 'paused', label: 'Paused' },
  { value: 'archived', label: 'Archived' },
]

const EMPTY_FORM = {
  name: '',
  description: '',
  property_type: 'house',
  address: '',
  city: '',
  state: '',
  postal_code: '',
  country: '',
  bedrooms: '',
  bathrooms: '',
  max_guests: '',
  price_per_night: '',
  status: 'draft',
}

function AddListingForm() {
  const navigate = useNavigate()
  const { user } = useAuth()
  const { submitCreateProperty } = useProperties()
  const { mutate, isPending, error } = submitCreateProperty

  function handleSubmit(data) {
    mutate(data, { onSuccess, onError })
  }

  return (
    <PropertyForm
      onSubmit={handleSubmit}
      isPending={isPending}
      error={error}
      submitLabel="Create Listing"
    />
  )
}

export default AddListingForm
