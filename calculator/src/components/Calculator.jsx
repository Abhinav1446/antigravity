import React, { useState } from 'react';
import Display from './Display';
import Keypad from './Keypad';
import History from './History';
import { calculate } from '../utils/calculate';
import './Calculator.css';

const Calculator = () => {
    const [input, setInput] = useState('');
    const [result, setResult] = useState(null);
    const [history, setHistory] = useState([]);

    const handleButtonClick = (value, type) => {
        if (type === 'clear') {
            if (value === 'C') {
                setInput('');
                setResult(null);
            } else if (value === 'DEL') {
                setInput(input.slice(0, -1));
            }
        } else if (type === 'equals') {
            if (input) {
                const calcResult = calculate(input);
                setResult(calcResult);

                // Add to history (keep last 10)
                setHistory(prev => {
                    const newHistory = [{ expression: input, result: calcResult }, ...prev];
                    return newHistory.slice(0, 10);
                });
            }
        } else {
            // Reset result if typing new numbers after a calculation, unless it's an operator
            if (result !== null && type === 'number') {
                setInput(value);
                setResult(null);
            } else if (result !== null && type === 'operator') {
                setInput(result + value);
                setResult(null);
            } else {
                setInput(input + value);
            }
        }
    };

    return (
        <div className="calculator-wrapper">
            <div className="calculator">
                <Display input={input} result={result} />
                <Keypad onButtonClick={handleButtonClick} />
            </div>
            <History history={history} />
        </div>
    );
};

export default Calculator;
