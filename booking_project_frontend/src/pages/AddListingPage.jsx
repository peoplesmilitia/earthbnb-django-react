import { useNavigate } from 'react-router-dom'
import MainLayout from '../components/layout/MainLayout'
import AddListingForm from '../components/forms/AddListingForm'
import useAuth from '../hooks/useAuth'
import { useNotification } from '../hooks/useNotification'

function AddListingPage() {
  const navigate = useNavigate()
  const { user } = useAuth()
  const showNotification = useNotification()

  function handleSuccess(property) {
    showNotification(`"${property.name}" was created successfully!`, 'success')
    navigate(`/hosts/${user.id}`)
  }

  function handleError(error) {
    showNotification(error.message || 'Failed to create listing.', 'error')
  }

  return (
    <MainLayout>
      <div className="max-w-3xl mx-auto">
        <h1 className="text-3xl font-bold mb-2">Add New Listing</h1>
        <p className="text-base-content/60 mb-6">
          Fill in the details below to list a new property.
        </p>
        <div className="card bg-base-100 shadow">
          <div className="card-body">
            <AddListingForm onSuccess={handleSuccess} onError={handleError} />
          </div>
        </div>
      </div>
    </MainLayout>
  )
}

export default AddListingPage
