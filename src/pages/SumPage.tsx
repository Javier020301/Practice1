import InputValue from '../components/imput';
import { useState } from 'react';
import Button from '../components/button';
import { sum } from '../utils/calSumUtils';

export default function SumPage() {
  // Store the first number from the user
  const [num1, setNum1] = useState('');
  // Store the second number from the user
  const [num2, setNum2] = useState('');

  return (
    <section>
      <h2>Sum Two Numbers</h2>
      <div>
        <label htmlFor="num1">Number 1:</label>
        <InputValue value={num1} onChange={setNum1} />
      </div>
      <div>
        <label htmlFor="num2">Number 2:</label>
        <InputValue value={num2} onChange={setNum2} />
      </div>
      <br />
      <Button onClick={() => sum(num1, num2)} text = "Sum"/>
    </section>
  );
}
