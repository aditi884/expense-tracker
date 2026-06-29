let balance = 0;
let income = 0;
let expense = 0;
let bal = document.querySelector(".bal");
let inc = document.querySelector(".inc p:nth-child(2)");
let exp = document.querySelector(".exp p:nth-child(2)");

let des = document.querySelector(".des");
let amt = document.querySelector(".amt");
let sel = document.querySelector(".sel");
let btn = document.querySelector(".adt");

let history = document.querySelector(".history");

bal.innerHTML = "$0";
inc.innerHTML = "$0";
exp.innerHTML = "$0";

btn.addEventListener("click", function () {

    let description = des.value;
    let amount = Number(amt.value);
    let type = sel.value;
    if (description == "" || amount == "") {
        alert("Please Enter Description and Amount");
        return;
    }
    if (type == "Income") {
        income = income + amount;
        balance = balance + amount;
    }
    else {
        expense = expense + amount;
        balance = balance - amount;
    }
    // if(amount>500){
    //     alert("bhikarii...");
    //     return;
    // }

    bal.innerHTML = "$" + balance;
        inc.innerHTML = "$" + income;
        exp.innerHTML = "$" + expense;
    let transaction = document.createElement("p");
    if (type == "Income") {
        transaction.innerHTML =
            description + " : +$" + amount;
        transaction.style.color = "green";
    } else {
        transaction.innerHTML =
            description + " : -$" + amount;
        transaction.style.color = "red";
    }
    history.appendChild(transaction);
    des.value = "";
    amt.value = "";
});