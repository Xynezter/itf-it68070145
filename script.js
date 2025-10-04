// const myinput = document.getElementById("my input")
// let accountBalance = 0;
// let cashBalance = 0;

// function add(){
//     myinput.value = Number(myinput.value) + 1
// }

function SetBalance(){
    const accinput = document.getElementById("ACC-Balance").value;
    const cashinput = document.getElementById("Cash-Balance").value;
    if (isNaN(accinput) || isNaN(cashinput) || accinput < 0 || cashinput < 0) {
        alert("กรุณากรอกจำนวนเงินที่ถูกต้อง");
        return;
    }

    accountBalance = Number(accinput);
    cashBalance = Number(cashinput);

    const log = document.getElementById("history");
    log.value += `Account Balance: ${accountBalance} บาท, Cash Balance: ${cashBalance} บาท\n`;  
}

function option(){
    const operation = document.getElementById("operation").value;
    let amount = document.getElementById("amount").value;
    const log = document.getElementById("history");
    amount = Number(amount);
    if (amount === "" || isNaN(amount) || amount <= 0) {
        alert("กรุณากรอกจำนวนเงินที่ถูกต้อง");
        return;
    }
    if (operation === "Deposit") {
        if (amount > cashBalance) {
            alert("ยอดเงินในบัญชีไม่เพียงพอ");
            return;
        }
        accountBalance = Number(accountBalance) + amount;
        cashBalance = Number(cashBalance) - amount;
        log.value += `Deposited: ${amount} บาท, Account Balance: ${accountBalance} บาท, Cash Balance: ${cashBalance}\n`;
    } 
    else if (operation === "Withdraw") {
        if (amount > accountBalance) {
            alert("ยอดเงินในบัญชีไม่เพียงพอ");
            return;
        }
        accountBalance = Number(accountBalance) - amount;
        cashBalance = Number(cashBalance) + amount;
        log.value += `Withdrew: ${amount} บาท, Account Balance: ${accountBalance} บาท, Cash Balance: ${cashBalance}\n`;
    }
}