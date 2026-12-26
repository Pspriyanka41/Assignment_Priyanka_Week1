function numberType(a) {
    if (a===0) {
        console.log("a is neutral");
        
    } 
    else if (a < 0) {
        console.log("a is negative");
    } 
    else {
        
        console.log("a is positive");
        
    }
}

let number = -5;
numberType(number);

number = 24;
numberType(number);

number = 0;
numberType(number);