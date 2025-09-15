const allBtn = document.getElementsByClassName("add-btn");
// console.log(allBtn);
for (const btn of allBtn) {
    btn.addEventListener("click", (event) => {
        const name = event.target.parentNode.childNodes[1].innerText;

        const price = event.target.parentNode.childNodes[3].childNodes[1].innerText;

        const category = event.target.parentNode.childNodes[5].childNodes[1].innerText;

        const selectedContainer = document.getElementById("selected-players-container")

        // Update budget 
        const budget = getConvertedValue("budget");

        if (budget <= 0) {
            alert('Your Budget is over');
            return;
        } else {
            document.getElementById("budget").innerText = budget - price;
        }

        // Update Cart 
        const cart = getConvertedValue("cart");
        document.getElementById("cart").innerText = cart + 1;

        // Update Left

        const left = getConvertedValue("left");
        if (left <= 0) {
            alert('Your Pick Up Option is Over');
            return;
        } else {
            document.getElementById("left").innerText = left - 1;

        }



        const div = document.createElement("div");
        div.classList.add("selected-players");
        const p1 = document.createElement("p");
        const p2 = document.createElement("p");
        const p3 = document.createElement("p");
        p1.innerText = name;
        p2.innerText = price;
        p3.innerText = category;

        div.appendChild(p1);
        div.appendChild(p2);
        div.appendChild(p3);
        selectedContainer.appendChild(div);
        updateTotalCost(price);
        updateGrandTotal();

        // console.log(name, price, category);



    })
}

function updateGrandTotal(status) {
    const totalCost = getConvertedValue("total-cost");
    if (status == undefined) {

        document.getElementById("grand-total").innerText = totalCost;
    } else {
        const couponCode = document.getElementById("coupon-code").value;
        if (couponCode == "love25") {
            const discounted = totalCost * .2;
            const priceAfterCoupon = totalCost - discounted;

            document.getElementById("grand-total").innerText = priceAfterCoupon;
            // console.log(priceAfterCoupon);
            // console.log(discounted);
        } else {
            alert('Please Enter a Valid Coupon Code');
        }
    }

}

function updateTotalCost(value) {
    // console.log(value);
    const totalCost = getConvertedValue("total-cost");
    const sum = totalCost + parseInt(value);
    document.getElementById("total-cost").innerText = sum;

    const budget = getConvertedValue("budget");
    const convertedBudget = parseInt(budget);
    const moneyLeft = convertedBudget - parseInt(value);
    // console.log(moneyLeft);
}

function getConvertedValue(id) {
    const price = document.getElementById(id).innerText;
    const convertedPrice = parseInt(price);
    // console.log(convertedPrice);
    return convertedPrice;
}