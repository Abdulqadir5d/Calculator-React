// components/Calculator.jsx
import React, { useState } from 'react';
import './calculator.css';

const Calculator = () => {
  const [display, setDisplay] = useState('0');
  const [previousValue, setPreviousValue] = useState(null);
  const [operation, setOperation] = useState(null);
  const [waitingForNewValue, setWaitingForNewValue] = useState(false);
  const [history, setHistory] = useState([]);

  // Handle number input
  const handleNumberClick = (number) => {
    if (waitingForNewValue) {
      setDisplay(String(number));
      setWaitingForNewValue(false);
    } else {
      setDisplay(display === '0' ? String(number) : display + number);
    }
  };

  // Handle decimal point
  const handleDecimalClick = () => {
    if (waitingForNewValue) {
      setDisplay('0.');
      setWaitingForNewValue(false);
    } else if (!display.includes('.')) {
      setDisplay(display + '.');
    }
  };

  // Handle operations
  const handleOperationClick = (nextOperation) => {
    const inputValue = parseFloat(display);

    if (previousValue === null) {
      setPreviousValue(inputValue);
    } else if (operation) {
      const result = performCalculation(previousValue, inputValue, operation);
      setDisplay(String(result));
      setPreviousValue(result);
    }

    setWaitingForNewValue(true);
    setOperation(nextOperation);
  };

  // Perform calculations
  const performCalculation = (firstValue, secondValue, operation) => {
    let result;
    switch (operation) {
      case '+':
        result = firstValue + secondValue;
        break;
      case '-':
        result = firstValue - secondValue;
        break;
      case '×':
        result = firstValue * secondValue;
        break;
      case '÷':
        result = firstValue / secondValue;
        break;
      default:
        return secondValue;
    }

    // Add to history
    const historyEntry = {
      calculation: `${firstValue} ${operation} ${secondValue}`,
      result: result,
      timestamp: new Date().toLocaleTimeString()
    };
    
    setHistory(prevHistory => [historyEntry, ...prevHistory.slice(0, 9)]);
    return result;
  };

  // Handle equals
  const handleEqualsClick = () => {
    const inputValue = parseFloat(display);

    if (previousValue !== null && operation) {
      const result = performCalculation(previousValue, inputValue, operation);
      setDisplay(String(result));
      setPreviousValue(null);
      setOperation(null);
      setWaitingForNewValue(true);
    }
  };

  // Clear all
  const handleClearClick = () => {
    setDisplay('0');
    setPreviousValue(null);
    setOperation(null);
    setWaitingForNewValue(false);
  };

  // Clear entry
  const handleClearEntryClick = () => {
    setDisplay('0');
  };

  // Handle backspace
  const handleBackspaceClick = () => {
    if (display.length === 1 || (display.length === 2 && display.startsWith('-'))) {
      setDisplay('0');
    } else {
      setDisplay(display.slice(0, -1));
    }
  };

  // Handle percentage
  const handlePercentageClick = () => {
    const value = parseFloat(display);
    setDisplay(String(value / 100));
  };

  // Handle plus/minus
  const handlePlusMinusClick = () => {
    setDisplay(String(parseFloat(display) * -1));
  };

  // Clear history
  const clearHistory = () => {
    setHistory([]);
  };

  return (
    <div className="calculator-container">
      <div className="calculator-main">
        {/* Display */}
        <div className="calculator-display">
          <div className="display-value">{display}</div>
          {operation && (
            <div className="operation-indicator">{operation}</div>
          )}
        </div>
        
        {/* Keypad */}
        <div className="calculator-keypad">
          <div className="keypad-row">
            <button 
              className="btn btn-function" 
              onClick={handleClearEntryClick}
            >
              CE
            </button>
            <button 
              className="btn btn-function" 
              onClick={handleClearClick}
            >
              C
            </button>
            <button 
              className="btn btn-function" 
              onClick={handleBackspaceClick}
            >
              ⌫
            </button>
            <button 
              className="btn btn-operation" 
              onClick={() => handleOperationClick('÷')}
            >
              ÷
            </button>
          </div>
          
          <div className="keypad-row">
            <button 
              className="btn btn-number" 
              onClick={() => handleNumberClick(7)}
            >
              7
            </button>
            <button 
              className="btn btn-number" 
              onClick={() => handleNumberClick(8)}
            >
              8
            </button>
            <button 
              className="btn btn-number" 
              onClick={() => handleNumberClick(9)}
            >
              9
            </button>
            <button 
              className="btn btn-operation" 
              onClick={() => handleOperationClick('×')}
            >
              ×
            </button>
          </div>
          
          <div className="keypad-row">
            <button 
              className="btn btn-number" 
              onClick={() => handleNumberClick(4)}
            >
              4
            </button>
            <button 
              className="btn btn-number" 
              onClick={() => handleNumberClick(5)}
            >
              5
            </button>
            <button 
              className="btn btn-number" 
              onClick={() => handleNumberClick(6)}
            >
              6
            </button>
            <button 
              className="btn btn-operation" 
              onClick={() => handleOperationClick('-')}
            >
              -
            </button>
          </div>
          
          <div className="keypad-row">
            <button 
              className="btn btn-number" 
              onClick={() => handleNumberClick(1)}
            >
              1
            </button>
            <button 
              className="btn btn-number" 
              onClick={() => handleNumberClick(2)}
            >
              2
            </button>
            <button 
              className="btn btn-number" 
              onClick={() => handleNumberClick(3)}
            >
              3
            </button>
            <button 
              className="btn btn-operation" 
              onClick={() => handleOperationClick('+')}
            >
              +
            </button>
          </div>
          
          <div className="keypad-row">
            <button 
              className="btn btn-number btn-wide" 
              onClick={() => handleNumberClick(0)}
            >
              0
            </button>
            <button 
              className="btn btn-number" 
              onClick={handleDecimalClick}
            >
              .
            </button>
            <button 
              className="btn btn-equals" 
              onClick={handleEqualsClick}
            >
              =
            </button>
          </div>

          <div className="keypad-row">
            <button 
              className="btn btn-function" 
              onClick={handlePlusMinusClick}
            >
              ±
            </button>
            <button 
              className="btn btn-function" 
              onClick={handlePercentageClick}
            >
              %
            </button>
          </div>
        </div>
      </div>

      {/* History Panel */}
      <div className="calculator-history">
        <div className="history-header">
          <h3>History</h3>
          <button 
            className="btn-clear-history" 
            onClick={clearHistory}
            disabled={history.length === 0}
          >
            Clear
          </button>
        </div>
        <div className="history-list">
          {history.length === 0 ? (
            <div className="history-empty">
              No calculations yet
            </div>
          ) : (
            history.map((item, index) => (
              <div key={index} className="history-item">
                <div className="history-calculation">
                  {item.calculation}
                </div>
                <div className="history-result">
                  = {item.result}
                </div>
                <div className="history-time">
                  {item.timestamp}
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default Calculator;