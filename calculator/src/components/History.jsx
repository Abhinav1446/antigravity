import React from 'react';
import './History.css';

const History = ({ history }) => {
    return (
        <div className="history-container">
            <h3>History</h3>
            <div className="history-list">
                {history.length === 0 ? (
                    <p className="no-history">No history yet</p>
                ) : (
                    history.map((item, index) => (
                        <div key={index} className="history-item">
                            <div className="history-expression">{item.expression}</div>
                            <div className="history-result">= {item.result}</div>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
};

export default History;
