
function Product(name, price, category) {
    
    this.name=name;
    this.price=price;
    this.category=category;



    // Initialize instance properties

}



// Add displayProduct() to Product.prototype

Product.prototype.displayProduct=function(){
    console.log("price is",this.price,"product with name",this.name);
    
}


// Add applyDiscount() to Product.prototype

Product.prototype.applyDiscount()=function(discountP){

}


// Create three product instances


// Display product details


// Apply discounts


// Display updated product details