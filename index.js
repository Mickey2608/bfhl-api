// index.js
import express from "express";

const app = express();
app.use(express.json());

const FULL_NAME = "john_doe";
const DOB = "17091999"; // ddmmyyyy
const EMAIL = "john@xyz.com";
const ROLL = "ABCD123";

app.post("/bfhl", (req, res) => {
    try {
        const data = req.body.data;

        if (!Array.isArray(data)) {
            return res.status(400).json({ is_success: false, message: "Invalid input" });
        }

        let odd_numbers = [];
        let even_numbers = [];
        let alphabets = [];
        let special_characters = [];
        let sum = 0;
        let concat_str = "";

        data.forEach(item => {
            if (/^-?\d+$/.test(item)) {
                // It's a number
                let num = parseInt(item, 10);
                sum += num;
                if (num % 2 === 0) even_numbers.push(item);
                else odd_numbers.push(item);
            } else if (/^[a-zA-Z]+$/.test(item)) {
                // It's alphabet
                alphabets.push(item.toUpperCase());
                concat_str += item;
            } else {
                // Special char
                special_characters.push(item);
            }
        });

        // Reverse + alternating caps
        let rev = concat_str.split("").reverse();
        let altCaps = rev.map((ch, i) =>
            i % 2 === 0 ? ch.toUpperCase() : ch.toLowerCase()
        ).join("");

        res.status(200).json({
            is_success: true,
            user_id: `${FULL_NAME}_${DOB}`,
            email: EMAIL,
            roll_number: ROLL,
            odd_numbers,
            even_numbers,
            alphabets,
            special_characters,
            sum: sum.toString(),
            concat_string: altCaps
        });
    } catch (err) {
        res.status(500).json({ is_success: false, message: err.message });
    }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on ${PORT}`));
