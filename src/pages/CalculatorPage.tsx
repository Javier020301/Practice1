import { useState } from 'react';
import Button from '../components/button';
import InputValue from '../components/imput';
import { calculateExpression } from '../utils/calcAllUtils';

export default function CalculatorPage() {
  // Store the current calculator input value
  const [value, setValue] = useState('');

  // Add a button value to the current expression
  const clickButton = (buttonValue: string) => {
    setValue((previous) => previous + buttonValue);
  };

  // Reset the calculator value to empty
  const clearValue = () => {
    setValue('');
  };

  // Evaluate the current expression and show result
  const calculate = () => {
    const result = calculateExpression(value);
    setValue(result);
  };

  return (
    <section>
      <h2>Simple Calculator</h2>
      <div>
        <InputValue value={value || '0'} onChange={setValue} />
      </div>
      <div>
        <Button onClick={() => clickButton('1')} text="1" />
        <Button onClick={() => clickButton('2')} text="2" />
        <Button onClick={() => clickButton('3')} text="3" />
        <Button onClick={() => clickButton('+')} text="+" />
        <br />
        <Button onClick={() => clickButton('4')} text="4" />
        <Button onClick={() => clickButton('5')} text="5" />
        <Button onClick={() => clickButton('6')} text="6" />
        <Button onClick={() => clickButton('-')} text="-" />
        <br />
        <Button onClick={() => clickButton('7')} text="7" />
        <Button onClick={() => clickButton('8')} text="8" />
        <Button onClick={() => clickButton('9')} text="9" />
        <Button onClick={() => clickButton('*')} text="*" />
        <br />
        <Button onClick={clearValue} text="C" />
        <Button onClick={() => clickButton('0')} text="0" />
        <Button onClick={calculate} text="=" />
        <Button onClick={() => clickButton('/')} text="/" />
      </div>
    </section>
  );
}
