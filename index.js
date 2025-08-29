const express = require("express");
const bodyParser = require("body-parser");

const app = express();
app.use(bodyParser.json());

// Your details
const FULL_NAME = "john_doe"; // put your name in lowercase with underscore
const DOB = "17091999"; // ddmmyyyy format
const EMAIL = "john@xyz.com"; // your email
const ROLL_NUMBER = "ABCD123"; // your roll number

// POST route
app.post("/bfhl", (req, res) => {
try {
const inputArray = req.body.data;

if (!Array.isArray(inputArray)) {
return res.status(400).json({
is_success: false,
message: "Invalid input, expected an array"
});
}

let odd_numbers = [];
let even_numbers = [];
let alphabets = [];
let special_characters = [];
let sum = 0;
let concatChars = [];

inputArray.forEach(item => {
if (!isNaN(item)) {
// It's a number
const num = parseInt(item, 10);
if (num % 2 === 0) {
even_numbers.push(item.toString());
} else {
odd_numbers.push(item.toString());
}
sum += num;
} else if (/^[a-zA-Z]+$/.test(item)) {
// It's alphabets
alphabets.push(item.toUpperCase());
concatChars.push(...item.split(""));
} else {
// Special characters
special_characters.push(item);
}
});

// Build alternating caps string (reverse order)
let concat_string = "";
concatChars.reverse().forEach((ch, idx) => {
concat_string += idx % 2 === 0 ? ch.toUpperCase() : ch.toLowerCase();
});

res.status(200).json({
is_success: true,
user_id: `${FULL_NAME}_${DOB}`,
email: EMAIL,
roll_number: ROLL_NUMBER,
odd_numbers,
even_numbers,
alphabets,
special_characters,
sum: sum.toString(),
concat_string
});
} catch (err) {
res.status(500).json({ is_success: false, message: "Server error" });
}
});

// Run server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));