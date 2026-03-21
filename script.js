const container = document.querySelector("#container");


function calcDisplay() {
    container.innerHTML = ""; //important to redo an empty grid
    const display = document.createElement('div');
    display.classList.add('display');
    container.appendChild(display);
    const numberpad = document.createElement('div');
    numberpad.classList.add('numberpad');
    container.appendChild(numberpad);
    const numbers = document.createElement('div');
    numbers.classList.add('numbers');
    numberpad.appendChild(numbers);
    const operators = document.createElement('div');
    operators.classList.add('operators');
    numberpad.appendChild(operators);
    const operator = document.createElement('div');
    operator.classList.add('operator');
    operators.appendChild(operator);

    const add = document.createElement('button');
    add.classList.add('operator');
    add.textContent = "+";
    operator.appendChild(add);

    const sub = document.createElement('button');
    sub.classList.add('operator');
    sub.textContent = "-";
    operator.appendChild(sub);

    const multi = document.createElement('button');
    multi.classList.add('operator');
    multi.textContent = "X";
    operator.appendChild(multi);

    const divide = document.createElement('button');
    divide.classList.add('operator');
    divide.textContent = "%";
    operator.appendChild(divide);

    const equal = document.createElement('button');
    equal.classList.add('operator');
    equal.textContent = "=";
    operator.appendChild(equal);



  for (let i = 0; i < 10; i++) {
      let number = document.createElement('button');
      number.classList.add('number');
      number.textContent = i;
      numbers.appendChild(number);
  }
}


calcDisplay();

function add(a,b){
    return a+b;
}

function sub(a,b){
    return a-b;
}

function div(a,b){
    return a/b;
}

function multi(a,b){
    return a*b;
}

function operate(num1, num2, operator){
    btn.onclick = () => {
        

}
    if(operator=="+"){
        return add(num1,num2);
    }

    else if(operator=="-"){
        return sub(num1,num2);
    }

    else if(operator=="/"){
        return div(num1,num2);
    }

    else if(operator=="*"){
        return multi(num1,num2);
    }
}

