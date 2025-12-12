// sablonas pagal kuri kepsim
class Book{
    constructor(title, author, year){
        this.title = title;
        this.author = author;
        this.year = year;
    }
    // metodas - grazina knygos aprasyma
    getSummary(){ // getter void - returnina kazka
        // console.log(`--Title${this.title},by Author:${this.author}, year:${this.year}`)
        return `${this.title} by ${this.author} (${this.year})`;
    }
}
// -----------------------------------------EXTENDS CLASS-----------------------------------
class EBook extends Book{
    constructor(title,author,year, fileSize){
        super(title, author, year); //call constructor on base class
        this.fileSize = fileSize;
    }
    getSummary() {
        return `${this.title} by ${this.author} (${this.year}) - ${this.fileSize} MB`;
    }
    // tinka ir taip
    // getSummary() {
    //     return `${super.getSummary()} - ${this.fileSize} MB`;
    // }
}
class Catalog{
    constructor(name){
        this.name = name;
        this.books = [];
    } // prideda
    addBook(book){
        this.books.push(book);
    }
    // remove
    removeBook(title){
        this.books = this.books.filter(book => book.title !== title);
    } // isveda visas
    listBooks(){
        console.log(`Katalogas: ${this.name}`);
        this.books.forEach(book=>{
            console.log(book.getSummary());
        });
    } // randa pagal title
    findBook(title){
        return this.books.find(book=>book.title === title);
    }
}
const myCatalog = new Catalog("Katalogas");//+new katalogas
const book1 = new Book("The Hobbit", "J.R.R. Tolkien", 1937); //+book
const ebook1 = new EBook("Clean Code", "Robert C. Martin", 2008, 5) //+Ebook

myCatalog.addBook(book1); // prideti book
myCatalog.addBook(ebook1); // prideti Ebook 
myCatalog.listBooks(); // isvesti visas books

const rastaBook = myCatalog.findBook("Clean Code"); //rasti book
// console.log("Rasta knyga:", rastaBook);
console.log("Rasta knyga:", rastaBook ? rastaBook.getSummary() : "Nerasta");

myCatalog.removeBook("The Hobbit"); //pasalint koda
myCatalog.listBooks(); // isvest kataloga