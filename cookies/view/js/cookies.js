document.getElementById('btn').onclick = function() {
    document.getElementById("cookies").scrollIntoView({behavior: "smooth"});
}

const links = document.querySelectorAll(".nav-item > a");
for (let i = 0; i < links.length; i++) {
    links[i].onclick = function() {
        document.getElementById(links[i].getAttribute("data-link")).scrollIntoView({behavior: "smooth"});
    }
}

const buttons = document.querySelectorAll(".products-item .btn");
for (let i = 0; i < buttons.length; i++) {
    buttons[i].onclick = function() {
        document.getElementById("order").scrollIntoView({behavior: "smooth"});
    }
}

const prices = document.getElementsByClassName('cookies-price');
document.getElementById('changeCurrency').onclick = function(e) {
    const currentCurrency = e.target.innerText;

    let newCurrency = 'USD';
    let coefficient = 1;
    if (currentCurrency === 'USD') {
        newCurrency = 'RUB';
        coefficient = 91;
    } else if (currentCurrency === 'RUB') {
        newCurrency = 'BYN';
        coefficient = 3.3;
    } else if (currentCurrency === 'BYN') {
        newCurrency = 'EUR';
        coefficient = 0.9;
    } else if (currentCurrency === 'EUR') {
        newCurrency = 'JPY';
        coefficient = 6.9;
    }

    e.target.innerText = newCurrency;
    
    for (let i = 0; i < prices.length; i++) {
        prices[i].innerText = +(prices[i].getAttribute("data-base-price") * coefficient).toFixed(1) + " " + newCurrency;
    }
}



const product = document.getElementById("product");
const userName = document.getElementById("userName");
const phone = document.getElementById("phone");
document.getElementById("orderBtn").onclick = function() {
    let hasError = false;

    [product, userName, phone].forEach(item =>{
        if (!item.value) {
            item.style.borderColor = "rgb(184, 11, 11)";
            hasError = true;
        } else {
            item.style.borderColor = "";
        }
    });

    if (!hasError) {
        [product, userName, phone].forEach(item =>{
           item.value = "";
        });
        alert("Ваш заказ принят!");
    }
}