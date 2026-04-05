export default function PeopleInput({ people, onChange }) {
  return (
    <div className="input-group">
      <label>Number of People</label>
      <div className="input-wrapper">
        <span className="input-prefix">👤</span>
        <input
          type="number"
          min="1"
          placeholder="1"
          value={people}
          onChange={e => onChange(Math.max(1, Number(e.target.value)))}
        />
      </div>
      {people < 1 && (
        <p className="error">Can't be less than 1</p>
      )}
    </div>
  )
}