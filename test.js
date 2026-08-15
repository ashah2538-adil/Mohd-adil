const { add, subtract, multiply, divide } = require('./script.js');

function assertEqual(actual, expected, message) {
    if (actual !== expected) {
        throw new Error(`Test failed: ${message}. Expected ${expected}, but got ${actual}`);
    }
}

try {
    // Test addition
    assertEqual(add(2, 3), 5, "2 + 3 should be 5");
    assertEqual(add(-1, 1), 0, "-1 + 1 should be 0");

    // Test subtraction
    assertEqual(subtract(5, 3), 2, "5 - 3 should be 2");
    assertEqual(subtract(0, 5), -5, "0 - 5 should be -5");

    // Test multiplication
    assertEqual(multiply(4, 3), 12, "4 * 3 should be 12");
    assertEqual(multiply(-2, 3), -6, "-2 * 3 should be -6");

    // Test division
    assertEqual(divide(10, 2), 5, "10 / 2 should be 5");
    assertEqual(divide(5, 0), 'Error', "Division by zero should return 'Error'");

    console.log("All tests passed successfully!");
} catch (error) {
    console.error(error.message);
    process.exit(1);
}
