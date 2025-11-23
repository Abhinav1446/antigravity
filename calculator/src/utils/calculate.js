import { evaluate } from 'mathjs';

export const calculate = (expression) => {
    try {
        // Replace visual symbols with math operators
        let sanitizedExpression = expression
            .replace(/×/g, '*')
            .replace(/÷/g, '/')
            .replace(/π/g, 'pi')
            .replace(/√\(([^)]+)\)/g, 'sqrt($1)') // Handle sqrt(x)
            .replace(/√(\d+)/g, 'sqrt($1)')       // Handle sqrt16
            .replace(/\^/g, '^')
            .replace(/log/g, 'log10')
            .replace(/ln/g, 'log');

        // Handle percentage
        // If % is used, we might need custom logic or let mathjs handle it if it supports it (it does 50% -> 0.5)

        const result = evaluate(sanitizedExpression);

        // Format result to avoid floating point errors (e.g. 0.1 + 0.2)
        return parseFloat(result.toPrecision(14)).toString();
    } catch (error) {
        return 'Error';
    }
};
