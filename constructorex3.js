const cart = {
    items: [],
    totalAmount: 0,

    addItem(Iname,Iprice){
        this.items.push({
            Iname:Iname,
            Iprice:Iprice,
        })
        this.totalAmount+=Iprice;

    },
    displayCart:function(){
        console.log(this.items);
        console.log(this.totalAmount);
    }

};

// Test your cart below

cart.addItem("Keyboard", 1500);
cart.addItem("Mouse", 700);
cart.addItem("Monitor", 8000);

cart.displayCart();

// cart.removeItem("Mouse");

cart.displayCart();