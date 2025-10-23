/*arrow function:shorthand of a main function.symbol =>.
//..with return..nrml function...//
function add(a,b){
    c=a+b;
    return c;
    console.log(add(3,4));
}
//...without return..arrow function...here we dont have any function, braces,return//
const add = (a, b) => a + b;//without function
console.log(add(5, 3));//both values

const add1= e=>e+4;//with function
console.log(add1(4));//single value*/


/* call by function: a function passed by an arguments to another function

function function1(name,call){
    console.log("helloo women" +name);
    console.log(call(name));
}
const function2 = name =>"hello"+name;
const function3 = name =>"bye"+name;
function1('uma',function2);
function1('krishna veni',function3);*/

/*function function1(a, b, call) {
  call(a, b);
}
function function2(a, b) {
  console.log('Multiplication', a * b);
  console.log('Division', a / b);
}
function1(10, 5, function2);*/

/*function function1(name, call1, call2, call3) {
  console.log("biscuit" + name);
  console.log(call1(name));
  console.log(call2(name));
  console.log(call3(name));
}

const function2 = name => "good day " + name;
const function3 = name => "oreo " + name;
const function4 = name => "malkist" + name;

function1("biscuit", function2, function3, function4);*/


