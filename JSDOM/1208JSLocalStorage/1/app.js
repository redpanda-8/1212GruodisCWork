localStorage.setItem("firstName", "Tadas");
localStorage.setItem("lastName", "Tadaitis");


console.log("Vardas", localStorage.getItem("firstName"));
console.log(localStorage);

// for (let value in localStorage){
//     console.log(localStorage[value])
// }

const movies = ["Matrix", "Terminator", "Anabele"]

localStorage.setItem("moviesList", JSON.stringify(movies));

console.log(JSON.parse(localStorage.getItem("moviesList")));

for(let movie of JSON.parse(localStorage.getItem("moviesList"))){
    console.log(movie)
}