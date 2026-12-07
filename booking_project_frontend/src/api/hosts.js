import apiClient from './client'

export async function fetchHostDetails() {
  const res = await apiClient('/auth/me/')
  if (!res.ok) throw new Error('Failed to fetch host details.')
  return res.json()
}

export async function fetchHostProperties({ page, status } = {}) {
  const params = new URLSearchParams()
  if (page) params.append('page', page)
  if (status) params.append('status', status)
  const res = await apiClient(`/properties/host_properties/?${params}`)
  if (!res.ok) throw new Error('Failed to fetch host properties.')
  return res.json()
}

export async function fetchHostStats() {
  const res = await apiClient('/properties/host_stats/')
  if (!res.ok) throw new Error('Failed to fetch host stats.')
  return res.json()
}
