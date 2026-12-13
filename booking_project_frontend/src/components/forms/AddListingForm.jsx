function AddListingForm({ onSuccess, onError }) {
	const { submitCreateProperty } = useProperties()
	const { mutate, isPending, error } = useProperties()
	const [form, setForm] = useState(EMPTY_FORM)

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
}
