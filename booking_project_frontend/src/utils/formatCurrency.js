const currencyFormatter = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
})

export default function formatCurrency(value) {
  return currencyFormatter.format(Number(value) || 0)
}
