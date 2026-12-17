import { useState } from 'react'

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
  latitude: '',
  longitude: '',
  status: 'draft',
}

function buildInitialForm(initialValues) {
  const form = { ...EMPTY_FORM }
  Object.keys(EMPTY_FORM).forEach((key) => {
    const value = initialValues?.[key]
    if (value !== null && value !== undefined) form[key] = String(value)
  })
  return form
}

const FRONTEND_ONLY_FIELDS = ['state', 'postal_code']

function toPayload(form) {
  return Object.fromEntries(
    Object.entries(form).filter(([key]) => !FRONTEND_ONLY_FIELDS.includes(key))
  )
}

function toCoordinate(value) {
  return value === '' ? null : value
}

function PropertyForm({ initialValues, onSubmit, isPending = false, error = null, submitLabel = 'Save' }) {
  const [form, setForm] = useState(() => buildInitialForm(initialValues))

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  function handleSubmit(e) {
    e.preventDefault()
    onSubmit({
      ...toPayload(form),
      bedrooms: Number(form.bedrooms),
      bathrooms: Number(form.bathrooms),
      max_guests: Number(form.max_guests),
      latitude: toCoordinate(form.latitude),
      longitude: toCoordinate(form.longitude),
    })
  }

  function textField(name, label, { type = 'text', step, min, max, required = true } = {}) {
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
          min={min}
          max={max}
          className="input input-bordered w-full"
          value={form[name]}
          onChange={handleChange}
          required={required}
        />
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      {error && (
        <div role="alert" className="alert alert-error">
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
        {textField('state', 'State / Province', { required: false })}
        {textField('postal_code', 'Postal code', { required: false })}
        {textField('country', 'Country')}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {textField('latitude', 'Latitude (optional)', { type: 'number', step: '0.000001', min: '-90', max: '90', required: false })}
        {textField('longitude', 'Longitude (optional)', { type: 'number', step: '0.000001', min: '-180', max: '180', required: false })}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {textField('bedrooms', 'Bedrooms', { type: 'number', step: '1', min: '0' })}
        {textField('bathrooms', 'Bathrooms', { type: 'number', step: '1', min: '0' })}
        {textField('max_guests', 'Max guests', { type: 'number', step: '1', min: '1' })}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {textField('price_per_night', 'Price per night', { type: 'number', step: '0.01', min: '0.01' })}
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

      <button type="submit" className="btn bg-green-600 hover:bg-green-700 text-white border-none disabled:opacity-50 disabled:cursor-not-allowed mt-2" disabled={isPending}>
        {isPending ? <span className="loading loading-spinner loading-sm" /> : submitLabel}
      </button>
    </form>
  )
}

export default PropertyForm
