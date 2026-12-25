const price = Number(promt("enter price"))
const people = Number(promt("enter number of people"))
const tip = Number(promt("enter tip percentage"))

let tipamount = 0;

function splitBill(price, people, tip = 0) {
    tipamount = price * tip / 100
    return (price + tipamount) / people
}

console.log("price::" + price)
console.log(`tip amount::${tipamount}`)
console.log(`each person pays::${splitBill(price, people, tip)}`)