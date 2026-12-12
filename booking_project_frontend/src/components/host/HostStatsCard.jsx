function HostStatsCard({ title, value, description }) {
  return (
    <div className="card bg-success/10 border border-success/30 shadow-sm">
      <div className="card-body">
        <h3 className="text-sm font-medium uppercase tracking-wide text-success">
          {title}
        </h3>
        <p className="text-3xl font-bold text-success mt-1">{value}</p>
        {description && (
          <p className="text-sm text-base-content/70 mt-1">{description}</p>
        )}
      </div>
    </div>
  )
}

export default HostStatsCard