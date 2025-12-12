const form= ()=>{
    return `
    <div class="form-group mb-2">
        <input type="text" class="form-control term" placeholder="Adresas">
    </div>
    <div class="form-group mb-2">
        <input type="text" class="form-control result" readonly>
    </div>
    <button type="submit" class="btn btn-primary mb-2">Ieskoti kodo</button>
    `
}

export default form