let countEl = document.getElementById("countEl")

let count = 0
function add() {
    count += 1
    countEl.innerText = count
}
let saveEl = document.getElementById("save-el")
function save() {
    const dash = count + " - "
    
    saveEl.textContent +=  dash
    console.log(count)
     count = 0
    countEl.innerText = count
}
