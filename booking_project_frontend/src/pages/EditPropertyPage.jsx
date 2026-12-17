import { Link, useNavigate, useParams } from 'react-router-dom'
import MainLayout from '../components/layout/MainLayout'
import PropertyForm from '../components/forms/PropertyForm'
import useAuth from '../hooks/useAuth'
import usePropertyDetails from '../hooks/usePropertyDetails'
import useUpdateProperty from '../hooks/useUpdateProperty'
import { useNotification } from '../hooks/useNotification'

function EditPropertyPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { user } = useAuth()
  const showNotification = useNotification()
  const { property, isLoading, isError, error } = usePropertyDetails(id)
  const { mutate, isPending, error: updateError } = useUpdateProperty()

  function handleSubmit(data) {
    mutate(
      { id, data },
      {
        onSuccess: (updated) => {
          showNotification(`"${updated.name}" was updated successfully!`, 'success')
          navigate(`/hosts/${user.id}`)
        },
        onError: (err) => {
          showNotification(err.message || 'Failed to update listing.', 'error')
        },
      }
    )
  }

  function renderContent() {
    if (isLoading) {
      return (
        <div className="flex justify-center py-12">
          <span className="loading loading-spinner loading-lg" />
        </div>
      )
    }

    if (error?.status === 404) {
      return (
        <div role="alert" className="alert alert-warning flex flex-wrap justify-between">
          <span>Property not found. It may have been deleted.</span>
          <Link to="/" className="btn btn-sm bg-green-600 hover:bg-green-700 text-white border-none">
            Back to home
          </Link>
        </div>
      )
    }

    if (isError) {
      return (
        <div role="alert" className="alert alert-error">
          <span>{error?.message || 'Failed to load this listing.'}</span>
        </div>
      )
    }

    if (property?.host?.id !== user?.id) {
      return (
        <div role="alert" className="alert alert-warning">
          <span>You can only edit your own listings.</span>
        </div>
      )
    }

    return (
      <div className="card bg-base-100 shadow">
        <div className="card-body">
          <PropertyForm
            key={property.id}
            initialValues={property}
            onSubmit={handleSubmit}
            isPending={isPending}
            error={updateError}
            submitLabel="Save Changes"
          />
        </div>
      </div>
    )
  }

  return (
    <MainLayout>
      <div className="max-w-3xl mx-auto">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
          <h1 className="text-3xl font-bold">Edit Listing</h1>
          {user && (
            <Link to={`/hosts/${user.id}`} className="btn btn-ghost btn-sm">
              Back to my listings
            </Link>
          )}
        </div>
        <p className="text-base-content/60 mb-6">
          Update the details below and save to publish your changes.
        </p>
        {renderContent()}
      </div>
    </MainLayout>
  )
}

export default EditPropertyPage
