import searchService from "./searchService";

/*
const searchCode=()=>{
    document.querySelector('form').addEventListener("submit",(event)=>{
        event.preventDefault(); //kad neperkrautu
        const searchTerm = document.querySelector('.term').value;
        searchService(searchTerm)
        .then((result)=>result.json())
        // .then(data=>document.querySelector('.result').value = data.data[0].post_code) 
        .then(data=>console.log(data))
        //paprastai gaunam
        // .then(data=>console.log(data.data[0].post_code)) // norint gauti pasto koda iskart
    })
}

export default searchCode
*/
const searchCode = ()=>{
    document.querySelector('form').addEventListener("submit",(event)=>{
        event.preventDefault();
        const searchTerm = document.querySelector('.term').value;
        searchService(searchTerm)
         .then((result)=>result.json())
        //  .then(data=>console.log(data)) //tikrinimui
         .then(data=>document.querySelector('.result').value = data.data[0].post_code)
    })
}

export default searchCode