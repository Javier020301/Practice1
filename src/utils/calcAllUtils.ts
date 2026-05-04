// Utility functions for calculator operations
// Calculate the result of a mathematical expression with one operator
export function calculateExpression(value: string): string {
  // Use eval to compute the expression (note: eval can be dangerous in production)
  const result = eval(value);
  // Convert result to string and return
  return result.toString();
}


