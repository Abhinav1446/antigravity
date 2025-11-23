import React, { useRef, useEffect } from 'react';
import './Display.css';

const Display = ({ input, result }) => {
    const inputRef = useRef(null);

    // Auto-scroll to end of input
    useEffect(() => {
        if (inputRef.current) {
            inputRef.current.scrollLeft = inputRef.current.scrollWidth;
        }
    }, [input]);

    return (
        <div className="display-container">
            <div className="result-display">
                {result !== null && <span className="result-text">= {result}</span>}
            </div>
            <div className="input-display" ref={inputRef}>
                {input || '0'}
            </div>
        </div>
    );
};

export default Display;
