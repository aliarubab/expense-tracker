const titleInput = document.getElementById("title");
const amountInput = document.getElementById("amount");
const categoryInput = document.getElementById("category");
const addBtn = document.getElementById("add-btn");
const expenseList = document.getElementById("expense-list");
const totalAmount = document.getElementById("total-amount");

let expenses = [];
let total = 0;

addBtn.addEventListener("click", () => {
    const title = titleInput.value.trim();
    const amount = Number(amountInput.value);
    const category = categoryInput.value;

    if (title === "" || amount <= 0) {
        alert("Please enter valid title and amount");
        return;
    }

    const expense = {
        id: Date.now(),
        title,
        amount,
        category
    };

    expenses.push(expense);
    total += amount;

    updateUI();
    clearInputs();
});

function updateUI() {
    expenseList.innerHTML = "";

    expenses.forEach(exp => {
        const li = document.createElement("li");
        li.classList.add("expense-item");

        li.innerHTML = `
            <span>${exp.title} (${exp.category}) - ${exp.amount} PKR</span>
            <button class="delete-btn" onclick="deleteExpense(${exp.id})">X</button>
        `;
        expenseList.appendChild(li);
    });

    totalAmount.textContent = total;
}

function deleteExpense(id) {
    const item = expenses.find(e => e.id === id);
    total -= item.amount;

    expenses = expenses.filter(e => e.id !== id);
    updateUI();
}

function clearInputs() {
    titleInput.value = "";
    amountInput.value = "";
    categoryInput.value = "Food";
}