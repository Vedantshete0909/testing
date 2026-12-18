let heading = document.querySelector("#heading");
heading.textContent = "My Product Store";



let products = document.querySelectorAll(".product");


let totalProducts = products.length;
console.log("Total Products:", totalProducts);




products[0].className = "product featured";





let price = products[1].getAttribute("data-price");
console.log("Second Product Price:", price);




products[2].setAttribute("data-price", "4500");



let secondHeading = products[1].querySelector("h3");
secondHeading.textContent = "Gaming Mouse";


let summary = document.querySelector("#summary");
summary.textContent = "Total number of products: " + totalProducts;