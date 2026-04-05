import { useState } from 'react';
import BillInput from './components/BillInput.jsx';
import TipSelector from './components/TipSelector.jsx';
import PeopleInput from './components/PeopleInput.jsx';
import ResultCard from './components/ResultCard.jsx';
import './index.css';

export default function App() {
  const [bill, setBill] = useState('');
  const [tip, setTip] = useState(15);
  const [people, setPeople] = useState(1);

  function handleReset() {
    setBill('');
    setTip(15);
    setPeople(1);
  }

  return (
    <div className="app">
      <div className="card">
        <h1>Tip Calculator</h1>

        <div className="inputs">
          <BillInput
            bill={bill}
            onChange={setBill}
          />
          <TipSelector
            tip={tip}
            onChange={setTip}
          />
          <PeopleInput
            people={people}
            onChange={setPeople}
          />
        </div>

        <ResultCard
          bill={bill}
          tip={tip}
          people={people}
          onReset={handleReset}
        />
      </div>
    </div>
  )
}