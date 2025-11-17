function appendValue(value){
    document.getElementById("display").value += value;
}

function clearDisplay(){
    document.getElementById("display").value = "";
}

function calculate(){
    const display = document.getElementById("display");
    console.log(display.value)
    try{
        display.value = eval(display.value);

    }catch{
        display.value ="Error";
    }
}