/**
 * Finds minimum operations required to create an ordering conflict.
 */
function minimumAdjustment(values) {
    let minimumOperations = Infinity;

    for (let i = 0; i < values.length - 1; i++) {

        const difference = values[i + 1] - values[i];

        // Already unordered
        if (difference < 0) {
            return 0;
        }

        const requiredOperations = Math.floor(difference / 2) + 1;

        minimumOperations = Math.min(
            minimumOperations,
            requiredOperations
        );
    }

    return minimumOperations;
}


// Example usage
const dataset = [1, 8, 10, 13];

console.log(
    "Required adjustments:",
    minimumAdjustment(dataset)
);
