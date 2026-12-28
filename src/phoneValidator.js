const fs = require("fs");

/**
 * Validates phone numbers using supported formats.
 */
function validatePhoneNumbers(filePath) {
    const content = fs.readFileSync(filePath, "utf8");

    const phonePattern =
        /^([0-9]{3}-[0-9]{3}-[0-9]{4}|\([0-9]{3}\) [0-9]{3}-[0-9]{4})$/;

    return content
        .split("\n")
        .filter(number => phonePattern.test(number));
}


// Example usage
const validNumbers = validatePhoneNumbers("./examples/sample-data.txt");

console.log(validNumbers.join("\n"));
