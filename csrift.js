let num1 = 7.45;
let num2 = '13.56';
num2 = Number(num2);
let result = Math.round(num1) * Math.round(num2);
document.write(result + "<br>");

let num3 = 20.3;
let num4 = 27.2;
let result2 = (num3 + num4).toFixed(2);
document.write(result2 + "<br>");

let num5 = 77;
let result3 = Math.sqrt(num5).toFixed(1);
console.log(result3);

let num6 = 3.55;
let result4 = Math.pow(num6, 3).toFixed(2);
console.log(result4);

function info(text) {
    alert(text);
}

function exponentiation(a, b) {
    let res = Math.pow(a, b);
    alert(res);
    return res;
}

function isEven(num) {
    return num % 2 === 0;
}

function cutString(text, count) {
    return text.slice(0, count);
}

function address(addr) {
    document.getElementById("my-Address").innerHTML += "<br>" + addr;
}
let userAddress = prompt("შეიყვანეთ თქვენი მისამართი:");
address(userAddress);

function roundMultiply(a, b, type) {
    let res = a * b;
    if (type === "ათეული") return Math.round(res / 10) * 10;
    if (type === "ერთეული") return Math.round(res);
    if (type === "ასეული") return Math.round(res / 100) * 100;
}

function removeHTML(text) {
    return text.replace(/HTML/g, "");
}

const squared = num => num * num;
