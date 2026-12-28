# 🚀 TextFlow Intelligence

A lightweight command-line data processing toolkit designed to analyze, validate, and transform structured text information efficiently.

![Text Processing](https://img.shields.io/badge/Project-TextFlow%20Intelligence-blue)
![Language](https://img.shields.io/badge/Language-JavaScript-yellow)
![Algorithm](https://img.shields.io/badge/Focus-Algorithms-green)

---

## 📌 Project Overview

**TextFlow Intelligence** is a developer-focused text automation utility that processes structured datasets using efficient algorithmic techniques.

The system can:

- ✅ Validate structured phone records
- ✅ Convert row-based text data into column-based formats
- ✅ Detect ordering conflicts inside numerical datasets

The project demonstrates how fundamental programming concepts such as **regular expressions, file parsing, arrays, and optimization techniques** can solve practical automation problems.

---

# 🌍 Real-World Scenario

Organizations frequently process large amounts of semi-structured text data:

- Customer contact lists
- Exported CSV-like reports
- Data migration files
- Log processing systems
- Quality control pipelines

TextFlow Intelligence acts as a small data quality assistant that checks, restructures, and analyzes information before it enters larger systems.

---

# 🧠 Core Concepts

The project is built around three major computational ideas:

| Feature | Concept Used |
|---|---|
| Phone Validator | Regular Expression Matching |
| Table Transformer | File Parsing & Matrix Transposition |
| Order Analyzer | Difference Analysis & Array Processing |

---

# ⚙️ How The System Works

## 1. Structured Data Validation

The validator scans each text entry and checks whether it matches supported formats.

Example:

Valid:

```
987-123-4567
(123) 456-7890
```

Invalid:

```
123456789
123-45-6789
```

---

## 2. Table Transformation Engine

The transformer changes horizontal data structures into vertical structures.

### Before

```
Name Age
Alice 21
Ryan 30
```

### After

```
Name Alice Ryan
Age 21 30
```

This is useful when converting reports between different formats.

---

## 3. Dataset Order Analyzer

The analyzer checks numerical sequences and calculates the minimum adjustment required to create an ordering conflict.

Example:

Input:

```
1 8 10 13
```

The system identifies how much transformation is needed to make the sequence invalid.

---

# 🔬 Algorithm & Data Structure

## Algorithms Used

### Regular Expression Matching

Used for:

- Pattern detection
- Input validation
- Data filtering

---

### Array-Based Processing

Used for:

- Storing intermediate values
- Rearranging data
- Comparing adjacent values

---

### Difference Analysis

The system calculates gaps between neighboring values:

```
difference = nextValue - currentValue
```

Then determines required operations based on the relationship between values.

---

# 🪜 Step-by-Step Logic

## Phone Validation

1. Read each line.
2. Compare against allowed patterns.
3. Keep only matching records.
4. Output valid entries.

---

## Text Transposition

1. Read each row.
2. Split data into columns.
3. Store values according to column index.
4. Print columns as new rows.

---

## Order Conflict Detection

1. Compare neighboring values.
2. Calculate the difference.
3. Determine the smallest modification needed.
4. Return the minimum required operations.

---

# ✨ Key Features

- ⚡ Fast text processing
- 🔍 Pattern-based validation
- 🔄 Table transformation support
- 📊 Dataset structure analysis
- 🧩 Clean modular design
- 💻 Command-line friendly

---

# 📂 Example Usage

## Phone Validation

### Input

```
987-123-4567
123456789
(123) 456-7890
```

### Output

```
987-123-4567
(123) 456-7890
```

---

## Table Transformation

### Input

```
name age
alice 21
ryan 30
```

### Output

```
name alice ryan
age 21 30
```

---

# ⏱️ Complexity Analysis

| Module | Time Complexity | Space Complexity |
|-|-|-|
| Phone Validation | O(n) | O(1) |
| Table Transformation | O(rows × columns) | O(columns) |
| Order Analysis | O(n) | O(1) |

---

# 🛠️ Technologies Used

- JavaScript (Node.js)
- Regular Expressions
- File System APIs
- Array Data Structures
- Command Line Interface

---

# 📁 Project Structure

```
TextFlow-Intelligence/
│
├── src/
│   ├── phoneValidator.js
│   ├── tableTransformer.js
│   └── orderAnalyzer.js
│
├── examples/
│   └── sample-data.txt
│
├── README.md
├── package.json
└── LICENSE
```

---

# ▶️ How To Run

## Clone Repository

```bash
git clone https://github.com/mirhamzarahman/textflow-intelligence.git
```

## Navigate Into Project

```bash
cd textflow-intelligence
```

## Install Dependencies

```bash
npm install
```

## Run Example

```bash
node src/phoneValidator.js
```

---

# 📚 Learning Outcomes

Through this project, I practiced:

- Building practical tools from algorithmic concepts
- Writing efficient data-processing logic
- Using regular expressions for validation
- Manipulating structured text data
- Designing reusable JavaScript modules

---

# 🔮 Future Improvements

Possible enhancements:

- Add CSV and JSON support
- Build a graphical dashboard
- Add automated report generation
- Create a REST API version
- Add database integration
- Support real-time data streams

---

# 📄 License

This project is licensed under the MIT License.

You are free to use, modify, and distribute this project with proper attribution.
