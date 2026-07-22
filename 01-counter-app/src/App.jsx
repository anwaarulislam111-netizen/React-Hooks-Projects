import { useState } from 'react'

import './App.css'

function App() {

  const [counter, setCounter] = useState(0);

  const addValue = () => {
    console.log("clicked", counter);
    setCounter(counter + 1);
  }
  const removeValue = () => {
  if (counter > 0) {
    setCounter(counter - 1);
  }
}
const resetValue = () => {
  setCounter(0);
}
  return (
  <div className="container">
    <h1>Counter App</h1>

    <h2>{counter}</h2>

    <div className="buttons">
      <button onClick={addValue}>Add</button>

      <button onClick={removeValue}>Remove</button>

      <button onClick={resetValue}>Reset</button>
    </div>
  </div>
);
}

export default App;