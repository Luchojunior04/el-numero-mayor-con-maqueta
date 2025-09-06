
const num1 = document.getElementById('num1Btn');
const num2 = document.getElementById('num2Btn');
const num3 = document.getElementById('num3Btn');


function calcular(){
    let numero1 = parseFloat(num1.value)|| 0;
    let numero2 = parseFloat(num2.value)|| 0;
    let numero3 = parseFloat(num3.value)|| 0;

    if (numero1 == 0 && numero2 == 0 && numero3 == 0) {
        numero1.classList.remove('theLargestNumber');
        numero2.classList.remove('theLargestumber');
        numero3.classList.remove('theLargestumber');
        return;

    }

    let theLargestNumber1 = false;
    let theLargestNumber2 = false;
    let theLargestNumber3 = false;

    if (numero1 > numero2 && numero1 > numero3) {
        theLargestNumber1 = true;
    } else if (numero2 > numero1 && numero2 > numero3) {
        theLargestNumber2 = true;
    } else if (numero3 > numero1 && numero3 > numero2) {
        theLargestNumber3 = true;
    } else{
        theLargestNumber1 = true;
        theLargestNumber2 = true;
        theLargestNumber3 = true;
    }

    if (theLargestNumber1) {
        num1.classList.add('theLargestNumber');
    }else{
        num1.classList.remove('theLargestNumber');
    }

    if (theLargestNumber2) {
        num2.classList.add('theLargestNumber');
    }else{
        num2.classList.remove('theLargestNumber');
    }

    if (theLargestNumber3) {
        num3.classList.add('theLargestNumber');
    }else{
        num3.classList.remove('theLargestNumber');
    }
  
}

 num1.addEventListener('input', calcular);
 num2.addEventListener('input', calcular);
 num3.addEventListener('input', calcular);


