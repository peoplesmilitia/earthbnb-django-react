import useProperties from '../../hooks/useProperties'
import PropertyForm from './PropertyForm'

function AddListingForm({ onSuccess, onError }) {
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
