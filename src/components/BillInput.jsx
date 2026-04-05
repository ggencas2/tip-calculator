export default function BillInput({ bill, onChange }) {
  return (
    <div className="input-group">
      <label>Bill Amount</label>
      <div className="input-wrapper">
        <span className="input-prefix">€</span>
        <input
          type="number"
          min="0"
          placeholder="0.00"
          value={bill}
          onChange={e => onChange(e.target.value)}
        />
      </div>
    </div>
  )
}