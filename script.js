let inBtn = document.querySelector("#Increment");
let deBtn = document.querySelector("#Decrement");
let reBtn = document.querySelector("#Reset");
let h5 = document.querySelector("h5");

let count = 0;

inBtn.addEventListener('click',() => {
    count++;
    h5.textContent = count;
})
deBtn.addEventListener('click',() => {
    if (count > 0) {
        count--;
    }
    h5.textContent = count;
})
reBtn.addEventListener('click',() => {
    count = 0;
    h5.textContent = count;
})
