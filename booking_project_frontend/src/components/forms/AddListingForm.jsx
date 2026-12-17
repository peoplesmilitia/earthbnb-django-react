import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import useProperties from '../../hooks/useProperties'
import useAuth from '../../hooks/useAuth'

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
  const [form, setForm] = useState(EMPTY_FORM)

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  function handleSubmit(e) {
    e.preventDefault()
    mutate(
      {
        ...form,
        bedrooms: Number(form.bedrooms),
        bathrooms: Number(form.bathrooms),
        max_guests: Number(form.max_guests),
      },
      { onSuccess: () => navigate(`/hosts/${user.id}`) }
    )
  }

  function textField(name, label, type = 'text', step) {
    return (
      <div className="form-control">
        <label className="label" htmlFor={`listing-${name}`}>
          <span className="label-text">{label}</span>
        </label>
        <input
          id={`listing-${name}`}
          name={name}
          type={type}
          step={step}
          className="input input-bordered w-full"
          value={form[name]}
          onChange={handleChange}
          required
        />
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      {error && (
        <div className="alert alert-error">
          <span>{error.message}</span>
        </div>
      )}

      {textField('name', 'Title')}

      <div className="form-control">
        <label className="label" htmlFor="listing-description">
          <span className="label-text">Description</span>
        </label>
        <textarea
          id="listing-description"
          name="description"
          className="textarea textarea-bordered w-full"
          rows={4}
          value={form.description}
          onChange={handleChange}
          required
        />
      </div>

      <div className="form-control">
        <label className="label" htmlFor="listing-property_type">
          <span className="label-text">Property type</span>
        </label>
        <select
          id="listing-property_type"
          name="property_type"
          className="select select-bordered w-full"
          value={form.property_type}
          onChange={handleChange}
        >
          {PROPERTY_TYPES.map((type) => (
            <option key={type.value} value={type.value}>
              {type.label}
            </option>
          ))}
        </select>
      </div>

      {textField('address', 'Address')}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {textField('city', 'City')}
        {textField('state', 'State')}
        {textField('postal_code', 'Postal code')}
        {textField('country', 'Country')}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {textField('bedrooms', 'Bedrooms', 'number')}
        {textField('bathrooms', 'Bathrooms', 'number', '0.5')}
        {textField('max_guests', 'Max guests', 'number')}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {textField('price_per_night', 'Price per night', 'number', '0.01')}
        <div className="form-control">
          <label className="label" htmlFor="listing-status">
            <span className="label-text">Status</span>
          </label>
          <select
            id="listing-status"
            name="status"
            className="select select-bordered w-full"
            value={form.status}
            onChange={handleChange}
          >
            {STATUSES.map((status) => (
              <option key={status.value} value={status.value}>
                {status.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      <button type="submit" className="btn btn-primary mt-2" disabled={isPending}>
        {isPending ? <span className="loading loading-spinner loading-sm" /> : 'Create Listing'}
      </button>
    </form>
  )
}

export default AddListingForm