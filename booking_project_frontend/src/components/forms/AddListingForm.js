import { useState } from 'react'
import useProperties from '../../hooks/useProperties'

const PROPERTY_TYPES = [
  { value: 'apartment', label: 'Apartment' },
  status: 'draft',
}

function AddListingForm({ onSuccess, onError }) {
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
      { onSuccess, onError }
    )
  } 
