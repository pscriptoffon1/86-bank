function f1() {
    let a = parseFloat(document.getElementById('inp1').value);
    let b = document.getElementById('currency').value;
    if (b == 'rub') {
        let sum = a / 86;
        document.getElementById('res').innerHTML = 'Result: ' + sum;
    }
     if (b == 'usd') {
        let sum = a * 86;
        document.getElementById('res').innerHTML = 'Result: ' + sum;
    }

}

























    // RUB -> EVRO
    if (from === "Rub" && to === "Evro") {
        if (rub < amount) {
            res1.textContent = "Не хватает денег";
            return;
        }
        rub = rub - amount;
        evro = evro + amount / 10;
        res1.textContent = "Перевод: " + (amount / 10).toFixed(2) + " Evro";
    }

    // USD -> RUB
    if (from === "Usd" && to === "Rub") {
        if (usd < amount) {
            res1.textContent = "Не хватает денег";
            return;
        }
        usd = usd - amount;
        rub = rub + amount * 8;
        res1.textContent = "Перевод: " + (amount * 8).toFixed(2) + " Rub";
    }
       // USD -> Evro
        if (from === "Usd" && to === "Evro") {
        if (usd < amount) {
            res1.textContent = "Не хватает денег";
            return;
        }
        usd = usd - amount;
        rub = rub + amount * 12;
        res1.textContent = "Перевод: " + (amount * 8).toFixed(2) + " Evro";
    }

    // EVRO -> RUB
    if (from === "Evro" && to === "Rub") {
        if (evro < amount) {
            res1.textContent = "Не хватает денег";
            return;
        }
        evro = evro - amount;
        rub = rub + amount * 10;
        res1.textContent = "Перевод: " + (amount * 10).toFixed(2) + " Rub";
    }
         
     // Evro -> usd
        if (from === "Usd" && to === "Rub") {
        if (usd < amount) {
            res1.textContent = "Не хватает денег";
            return;
        }
        usd = usd - amount;
        rub = rub + amount * 8;
        res1.textContent = "Перевод: " + (amount * 8).toFixed(2) + " Usd";
    }