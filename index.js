
// Get HTML elements
const expenseForm = document.getElementById("expenseForm");
const amountInput = document.getElementById("amount");
const descriptionInput = document.getElementById("description");
const categoryInput = document.getElementById("category");
const expenseList = document.getElementById("expenseList");
const submitBtn = document.getElementById("submitBtn");


// Fetch expenses from Local Storage on page load
let expenses = JSON.parse(localStorage.getItem("expenses")) || [];


// Track which expense is being edited
let editIndex = -1;


// Display expenses when page loads
displayExpenses();


// Add or Update Expense
expenseForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const amount = Number(amountInput.value);
    const description = descriptionInput.value.trim();
    const category = categoryInput.value;

    if (amount <= 0 || !description || !category) {
        alert("Please enter valid expense details");
        return;
    }

    const expense = {
        amount: amount,
        description: description,
        category: category
    };

    if (editIndex === -1) {

        // Add new expense
        expenses.push(expense);

    } else {

        // Update existing expense
        expenses[editIndex] = expense;

        editIndex = -1;
        submitBtn.textContent = "Add Expense";
    }

    // Save expenses in Local Storage
    localStorage.setItem("expenses", JSON.stringify(expenses));

    // Display updated expenses
    displayExpenses();

    // Clear form
    expenseForm.reset();

});


// Display Expenses
function displayExpenses() {

    expenseList.innerHTML = "";

    expenses.forEach(function(expense, index) {

        const expenseDiv = document.createElement("div");
        expenseDiv.className = "expense-item";

        const details = document.createElement("p");

        details.textContent =
            `Amount: ₹${expense.amount} | Description: ${expense.description} | Category: ${expense.category}`;

        // Edit Button
        const editButton = document.createElement("button");

        editButton.textContent = "Edit";
        editButton.className = "edit-btn";

        editButton.addEventListener("click", function() {
            editExpense(index);
        });


        // Delete Button
        const deleteButton = document.createElement("button");

        deleteButton.textContent = "Delete";
        deleteButton.className = "delete-btn";

        deleteButton.addEventListener("click", function() {
            deleteExpense(index);
        });


        // Add elements to expense div
        expenseDiv.appendChild(details);
        expenseDiv.appendChild(editButton);
        expenseDiv.appendChild(deleteButton);

        // Add expense div to list
        expenseList.appendChild(expenseDiv);

    });

}


// Edit Expense
function editExpense(index) {

    const expense = expenses[index];

    amountInput.value = expense.amount;
    descriptionInput.value = expense.description;
    categoryInput.value = expense.category;

    editIndex = index;

    submitBtn.textContent = "Update Expense";

}


// Delete Expense
function deleteExpense(index) {

    expenses.splice(index, 1);

    // Update Local Storage
    localStorage.setItem("expenses", JSON.stringify(expenses));

    // Display updated list
    displayExpenses();

    // Reset edit mode if necessary
    if (editIndex === index) {

        editIndex = -1;

        expenseForm.reset();

        submitBtn.textContent = "Add Expense";

    } else if (editIndex > index) {

        editIndex--;

    }

}
