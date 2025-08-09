const fs = require('fs');

// Convert value in given base to decimal
function convertToDecimal(base, value) {
    return parseInt(value, base);
}

// Perform Lagrange interpolation to find constant term (c)
function lagrangeInterpolation(points) {
    let c = 0; // constant term

    for (let i = 0; i < points.length; i++) {
        let term = points[i].y;
        let denom = 1;

        for (let j = 0; j < points.length; j++) {
            if (j !== i) {
                term *= (-points[j].x);
                denom *= (points[i].x - points[j].x);
            }
        }
        c += term / denom;
    }

    return Math.round(c); // ensure integer
}

function main(filename) {
    // Read and parse input JSON
    const data = JSON.parse(fs.readFileSync(filename, 'utf8'));
    const k = data.keys.k;

    let points = [];

    // Read first k points from JSON
    for (let i = 1; i <= k; i++) {
        let base = parseInt(data[i].base);
        let value = data[i].value;
        let x = i;
        let y = convertToDecimal(base, value);
        points.push({ x, y });
    }

    // Get the secret constant term
    const secret = lagrangeInterpolation(points);

    // Print only the secret in console
    console.log(secret);

    // Save to JSON file
    fs.writeFileSync("secret.json", JSON.stringify({ secret: secret }, null, 2));
}

// Command-line usage
if (process.argv.length < 3) {
    console.log("Usage: node lagrange.js <inputfile>");
} else {
    main(process.argv[2]);
}
