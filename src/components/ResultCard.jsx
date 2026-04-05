export default function ResultCard({ bill, tip, people, onReset }) {
  // derive all values — never store calculated results in state
  const tipAmount = (bill * tip) / 100;
  const total = Number(bill) + tipAmount;
  const tipPerPerson = people > 0 ? tipAmount / people : 0;
  const totalPerPerson = people > 0 ? total / people : 0;

  function formatCurrency(value) {
    return new Intl.NumberFormat('nl-NL', {
      style: 'currency',
      currency: 'EUR'
    }).format(value);
  }

  return (
    <div className="result-card">
      <div className="result-row">
        <div className="result-label">
          <span>Tip Amount</span>
          <small>per person</small>
        </div>
        <span className="result-value">
          {formatCurrency(tipPerPerson)}
        </span>
      </div>

      <div className="result-row">
        <div className="result-label">
          <span>Total</span>
          <small>per person</small>
        </div>
        <span className="result-value">
          {formatCurrency(totalPerPerson)}
        </span>
      </div>

      <div className="result-row secondary">
        <span>Total tip</span>
        <span>{formatCurrency(tipAmount)}</span>
      </div>

      <div className="result-row secondary">
        <span>Total bill</span>
        <span>{formatCurrency(total)}</span>
      </div>

      <button
        className="reset-btn"
        onClick={onReset}
        disabled={!bill}
      >
        Reset
      </button>
    </div>
  )
}