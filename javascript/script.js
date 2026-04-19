// script.js

setTimeout(() => {
    document.getElementById("loading").style.display = "none";
    document.getElementById("tableSection").style.display = "block";
}, 2000);



const searchInput = document.getElementById("searchInput");

searchInput.addEventListener("keyup", function(){

let value = this.value.toLowerCase();

let rows = document.querySelectorAll("#dataTable tbody tr");

rows.forEach(row => {

row.style.display =
row.innerText.toLowerCase().includes(value)
? ""
: "none";

});

});