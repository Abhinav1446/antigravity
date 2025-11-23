import React from 'react';
import Button from './Button';
import './Keypad.css';

const Keypad = ({ onButtonClick }) => {
    const buttons = [
        { label: 'C', type: 'clear' },
        { label: '(', type: 'function' },
        { label: ')', type: 'function' },
        { label: '÷', type: 'operator', value: '/' },

        { label: 'sin', type: 'function' },
        { label: 'cos', type: 'function' },
        { label: 'tan', type: 'function' },
        { label: 'log', type: 'function' },

        { label: '7', type: 'number' },
        { label: '8', type: 'number' },
        { label: '9', type: 'number' },
        { label: '×', type: 'operator', value: '*' },

        { label: '4', type: 'number' },
        { label: '5', type: 'number' },
        { label: '6', type: 'number' },
        { label: '-', type: 'operator' },

        { label: '1', type: 'number' },
        { label: '2', type: 'number' },
        { label: '3', type: 'number' },
        { label: '+', type: 'operator' },

        { label: '0', type: 'number' },
        { label: '.', type: 'number' },
        { label: '√', type: 'function', value: 'sqrt(' },
        { label: '^', type: 'operator' },

        { label: 'π', type: 'function', value: 'pi' },
        { label: 'ln', type: 'function' },
        { label: 'DEL', type: 'clear' },
        { label: '=', type: 'equals' },
    ];

    return (
        <div className="keypad">
            {buttons.map((btn, index) => (
                <Button
                    key={index}
                    label={btn.label}
                    type={btn.type}
                    onClick={() => onButtonClick(btn.value || btn.label, btn.type)}
                    className={btn.label === '=' ? 'equals-btn' : ''}
                />
            ))}
        </div>
    );
};

export default Keypad;
