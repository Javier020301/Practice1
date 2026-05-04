// Utility functions for sum operations
// Convert the inputs to numbers and show the sum
export function sum(value1: string, value2: string){
    // Parse string inputs to numbers
    const first = Number(value1);
    const second = Number(value2);
    // Calculate the sum
    const result = first + second;
    // Display the result in an alert dialog
    return alert("The sum is: " + result);
};
