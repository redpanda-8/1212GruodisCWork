const searchService=(address)=>{
    const url = "https://api.postit.lt/?term=";
    const key = "UNFYHJYNHGwWmFmG5Go1";
    return fetch(`${url} ${address}&key=${key}`)
}
export default searchService