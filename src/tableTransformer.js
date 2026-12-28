const fs = require("fs");

/**
 * Converts row-based text data into column-based format.
 */
function transposeTable(filePath) {
    const rows = fs.readFileSync(filePath, "utf8")
        .trim()
        .split("\n")
        .map(row => row.split(" "));

    const columns = [];

    rows.forEach(row => {
        row.forEach((value, index) => {
            if (!columns[index]) {
                columns[index] = [];
            }

            columns[index].push(value);
        });
    });

    return columns.map(column => column.join(" "));
}


// Example usage
const result = transposeTable("./examples/sample-data.txt");

console.log(result.join("\n"));
