// Variables Of Pages
let checkPrompt = document.querySelector(".age-check");
let calculator = document.querySelector(".calculator");
let apologyMessage = document.querySelector(".apology-message");
let result = document.getElementById("result");

// age check
document.getElementById("age-check-button").addEventListener('click', function(){
    let age = document.getElementById("age-input").value;
    if(age >= 18){
        checkPrompt.style.display = "none";
        calculator.style.display = "block";
    }else{
        checkPrompt.style.display = "none";
        apologyMessage.style.display = "block";
    }
})

document.getElementById("close-button").addEventListener('click', function(){
    apologyMessage.style.display = "none";
    checkPrompt.style.display = "block";
})

function clearResult() {
    result.value = "";
}

function deleteLast() {
   let Result = result.value.slice(0,-1);
   result.value = Result;
}

function insert(num) {
    result.value += num;
}

function calculate() {
    if(result.value == "Infinity" || result.value == "-Infinity" || result.value == "NaN"){
        result.style.color = "red";
        result.value = "Math Error or Invalid Input!";
        console.log(result.value);
        return;
    }else{
        result.style.color = "black";
        let calcResult = eval(result.value);
        calcResult = calcResult.toFixed(1);
        result.value = calcResult;
        console.log(result.value);
    }
}