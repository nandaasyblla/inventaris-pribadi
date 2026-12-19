function SummaryCard({ title, value, description, icon, color }) {
  return (
    <div className="summary-card">
      <div className={`summary-icon ${color}`}>
        {icon}
      </div>

      <div className="summary-content">
        <p>{title}</p>
        <h2>{value}</h2>
        <span>{description}</span>
      </div>
    </div>
  );
}

export default SummaryCard;