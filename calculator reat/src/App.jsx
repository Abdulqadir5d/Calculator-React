// App.js
import React from 'react';
import Calculator from './components/Calculator';
import './App.css';

function App() {
  return (
    <div className="App">
      <div className="app-header">
        <h1>Windows Calculator</h1>
        <p>React Calculator with History</p>
      </div>
      <Calculator />
    </div>
  );
}

export default App;