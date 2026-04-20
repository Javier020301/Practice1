import { useState } from 'react'
import './App.css'

function App() {
  const [num1, setNum1] = useState('');
  const [num2, setNum2] = useState('');

  function sum_number(){
    return alert("La suma es: " +(Number(num1) + Number(num2)))
  }

  return (
    <section>
      <section>
        <label htmlFor="num1">Insert number 1:</label>
        <input id="num1" type="text" onChange={(e) => setNum1(e.target.value)} />
      </section>
      <br />
      <section>
        <label htmlFor="num2">Insert number 2:</label>
        <input id="num2" type="text" onChange={(e) => setNum2(e.target.value)} />
      </section>
      <section>
        <button onClick={sum_number}>Sum</button>
      </section>
    </section>

  );

}

export default App
