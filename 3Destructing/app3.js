// Array destructing
const[firstName, lastName, email] = ["Tomas","Tomaitis","tom@m.com"];
console.log(firstName);

// Object destructing
const profile={
    firstName:"Tomas",
    lastName:"Tomaitis",
    email:"tom@m.com",
    city:"Kaunas",
    country:"LT"
}

const{firstName:fn, email:e} = profile;
console.log(`Name:${fn}, Email:${e}`)

// veikia tol kol zinai kiek tiksliai bus skaiciu
const sum = (a,b) => {
    return a+b;
}
console.log(`suma: ${sum,(10,12)}`)

// kai nezinai kiek bus   ... - kazkiek ju bus
const sum1 = (...numbers) => { // spread operator amd arrow fn
    
    // norint kad sudetu
    let sum = 0;
    for(let number of numbers){ // for of
        sum+= number;
    } return sum;
    // return numbers; -- ARBA vietoj console.log
    // console.log(numbers);
}
sum1(10,12,13,14)

const names = ["ieva", "darius", "marius"]
if(names.includes("Darius")){
    console.log("Kontaktas surastas")
} else{
    console.log("Kontaktas nerastas")
}