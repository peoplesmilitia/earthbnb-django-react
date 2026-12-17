function HostStatsCard({ title, value, description }) {
  return (
    <div className="card bg-base-100 border border-base-200 shadow-sm">
      <div className="card-body p-5">
        <h3 className="text-xs font-medium text-base-content/60">
          {title}
        </h3>
        <p className="text-3xl font-bold text-green-600 mt-1">{value}</p>
        {description && (
          <p className="text-xs text-base-content/50 mt-1">{description}</p>
        )}
      </div>
    </div>
  )
}

export default HostStatsCard