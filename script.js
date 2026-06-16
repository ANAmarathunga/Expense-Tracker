// DOM Elements
const balance = document.getElementById('balance');
const money_plus = document.getElementById('money-plus');
const money_minus = document.getElementById('money-minus');
const list = document.getElementById('list');
const form = document.getElementById('form');
const text = document.getElementById('text');
const amount = document.getElementById('amount');

// Get transactions from LocalStorage or initialize with an empty array
const localStorageTransactions = JSON.parse(localStorage.getItem('transactions'));
let transactions = localStorage.getItem('transactions') !== null ? localStorageTransactions : [];

// Add a new transaction
function addTransaction(e) {
    e.preventDefault();

    if (text.value.trim() === '' || amount.value.trim() === '') {
        alert('Please add a description and an amount');
        return;
    }

    const transaction = {
        id: generateID(),
        text: text.value,
        amount: +amount.value // Convert string to number using '+'
    };

    transactions.push(transaction);
    addTransactionDOM(transaction);
    updateValues();
    updateLocalStorage();

    // Reset form inputs
    text.value = '';
    amount.value = '';
}

// Generate a random ID for each transaction
function generateID() {
    return Math.floor(Math.random() * 100000000);
}

// Add transaction to the DOM list display
function addTransactionDOM(transaction) {
    // Determine the sign (plus for income, minus for expense)
    const sign = transaction.amount < 0 ? '-' : '+';
    const item = document.createElement('li');

    // Add class based on value
    item.classList.add(transaction.amount < 0 ? 'minus' : 'plus');

    // Create the inner HTML structure
    item.innerHTML = `
        ${transaction.text} <span>${sign}Rs. ${Math.abs(transaction.amount).toFixed(2)}</span>
        <button class="delete-btn" onclick="removeTransaction(${transaction.id})">x</button>
    `;

    list.appendChild(item);
}

// Update the balance, income, and expense totals
function updateValues() {
    const amounts = transactions.map(transaction => transaction.amount);

    // Calculate total balance
    const total = amounts.reduce((acc, item) => (acc += item), 0).toFixed(2);

    // Calculate total income
    const income = amounts
        .filter(item => item > 0)
        .reduce((acc, item) => (acc += item), 0)
        .toFixed(2);

    // Calculate total expense
    const expense = (
        amounts.filter(item => item < 0).reduce((acc, item) => (acc += item), 0) * -1
    ).toFixed(2);

    // Update UI elements
    balance.innerText = `Rs. ${total}`;
    money_plus.innerText = `+Rs. ${income}`;
    money_minus.innerText = `-Rs. ${expense}`;
}

// Remove transaction by ID
function removeTransaction(id) {
    transactions = transactions.filter(transaction => transaction.id !== id);
    updateLocalStorage();
    init();
}

// Update LocalStorage data
function updateLocalStorage() {
    localStorage.setItem('transactions', JSON.stringify(transactions));
}

// Initialize the application
function init() {
    list.innerHTML = '';
    transactions.forEach(addTransactionDOM);
    updateValues();
}

// Event Listeners
form.addEventListener('submit', addTransaction);

// Run init function on load
init();