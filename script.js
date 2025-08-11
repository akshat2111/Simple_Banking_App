let balance = 0;
let transactionList = document.getElementById("transactions");
let balanceDisplay = document.getElementById("balance");

function deposit() {
    let amount = parseFloat(document.getElementById("amount").value);
    if (amount > 0) {
        balance += amount;
        updateBalance();
        addTransaction(`Deposited ₹${amount}`);
    } else {
        alert("Enter a valid amount to deposit.");
    }
    document.getElementById("amount").value = "";
}

function withdraw() {
    let amount = parseFloat(document.getElementById("amount").value);
    if (amount > 0 && amount <= balance) {
        balance -= amount;
        updateBalance();
        addTransaction(`Withdrew ₹${amount}`);
    } else if (amount > balance) {
        alert("Insufficient balance.");
    } else {
        alert("Enter a valid amount to withdraw.");
    }
    document.getElementById("amount").value = "";
}

function updateBalance() {
    balanceDisplay.textContent = balance;
}

function addTransaction(text) {
    let li = document.createElement("li");
    li.textContent = text;
    transactionList.appendChild(li);
}
