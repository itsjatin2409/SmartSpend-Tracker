# SmartSpend Tracker 💰

A lightweight, offline personal expense and budget management application built using HTML, CSS, and JavaScript. SmartSpend helps users track daily expenses, manage monthly budgets, analyze spending patterns, and maintain transaction history through a simple dashboard.

## 🚀 Features

- **Expense Management:** Add, edit, and delete expenses.
- **Monthly Budget Tracking:** Set and update monthly spending budgets.
- **Expense Dashboard:** View total expenses, remaining budget, and transaction count.
- **Category-wise Analysis:** Visualize spending across different categories.
- **Search & Filter:** Search transactions by description and filter by category.
- **Sorting:** Sort transactions by newest date or highest amount.
- **CSV Export:** Download monthly transaction records as CSV files.
- **Offline Functionality:** Works directly in your browser without requiring a backend or internet connection.
- **Local Storage:** Automatically saves expense and budget data in the browser.
- **Input Validation:** Validates expense details and prevents invalid entries.

## 🛠️ Technologies Used

- HTML5
- CSS3
- JavaScript
- Browser LocalStorage
- Node.js (for running automated logic tests)

## 📂 Project Structure

```text
SmartSpend-Tracker/
│
├── index.html
├── styles.css
├── logic.js
├── test.js
├── README.md
│
└── js/
    ├── config.js
    ├── app.js
    ├── storage.js
    ├── filters.js
    ├── expenses.js
    ├── dashboard.js
    ├── budget.js
    ├── export.js
    ├── format.js
    ├── form.js
    └── cancel.js
```

## ⚙️ Installation & Setup

No installation or package dependencies are required to run the application.

1. Clone the repository:

```bash
git clone https://github.com/itsjatin2409/SmartSpend-Tracker.git
```

2. Open the project folder:

```bash
cd SmartSpend-Tracker
```

3. Open `index.html` in Google Chrome or Microsoft Edge.

## 🧪 Running Tests

Node.js is required to run the automated logic tests.

```bash
node test.js
```

The project includes 14 automated test cases covering:

- Expense calculations
- Budget calculations
- Category grouping
- Search and filtering
- Transaction sorting
- Input validation
- CSV generation

## 💾 Data Storage

SmartSpend uses browser LocalStorage to save expenses and monthly budgets.

**Note:** Data is stored locally in the browser. Clearing browser storage may delete saved application data. Initial transactions are illustrative demo records.

## 🎯 Purpose

SmartSpend was developed to provide a simple and accessible way to manage personal finances, monitor spending habits, and understand monthly expenses without depending on external services or databases.

## 👨‍💻 Author

**Jatin**

GitHub: https://github.com/itsjatin2409

---

If you find this project useful, consider giving it a ⭐ on GitHub!
