const items = ["computer", "phone", "tablet"]
console.log(items)

// Constructor
// Kaip sablonas - kaip klase
// nereiktu jo naudoti nes painus aprasymas
// jei func is D raides - reiskia tai yra konstruktorius
function createItem(title, price){
    let obj = {};
    obj.title = title; //object property
    obj.price = price;
    obj.print = function(){ //object method
        console.log(`Item data. Title: ${this.title}. Price: ${this.price}`)
    }
    return obj;
}

const computer = createItem("Computer", 12.56);

console.log(computer)

computer.print();

// TAIP reiktu naudoti - konnstruktorius kuris sukuria objekta
function CreateItem(title, price){
    this.title = title; //object property
    this.price = price;
    this.print = function(){ //object method
        console.log(`Item data. Title: ${this.title}. Price: ${this.price}`)
    }
}
// objektai
const computer2 = new CreateItem("Computer", 120.34);
const tablet = new CreateItem("Tablet", 82.34);
const phone = new CreateItem("Phone", 42.34);

computer.print();
tablet.print();
phone.print();

// NAUDINGOS FUNC apie objekt'us
// kokie yra properties objektu - NAUDOJAMI kai norim kazka pasitikrinti
console.log(Object.keys(computer));
console.log(Object.values(tablet)); // objekto reiksmes

// -----------------------------------------------------------------------------------------
CreateItem.prototype.print = function(){ //object method
        console.log(`Item data. Title: ${this.title}. Price: ${this.price}`)
    }