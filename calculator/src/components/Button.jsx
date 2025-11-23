import React from 'react';
import { motion } from 'framer-motion';
import './Button.css'; // We'll create this or put styles in App.css

const Button = ({ label, onClick, type = 'number', className = '' }) => {
    const isOperator = type === 'operator';
    const isFunction = type === 'function';
    const isEquals = type === 'equals';
    const isClear = type === 'clear';

    return (
        <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className={`calculator-btn ${type} ${className}`}
            onClick={() => onClick(label)}
        >
            {label}
        </motion.button>
    );
};

export default Button;
