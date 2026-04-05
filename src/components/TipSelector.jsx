const TIP_OPTIONS = [10, 15, 20, 25];

export default function TipSelector({ tip, onChange }) {
  return (
    <div className="input-group">
      <label>Tip Percentage</label>
      <div className="tip-buttons">
        {TIP_OPTIONS.map(option => (
          <button
            key={option}
            className={`tip-btn ${tip === option ? 'active' : ''}`}
            onClick={() => onChange(option)}
          >
            {option}%
          </button>
        ))}
        <input
          type="number"
          className="tip-custom"
          placeholder="Custom"
          min="0"
          max="100"
          onChange={e => onChange(Number(e.target.value))}
        />
      </div>
    </div>
  )
}