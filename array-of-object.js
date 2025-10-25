const products = [ { id: 1, name: "Laptop", price: 50000 },
     { id: 2, name: "Mouse", price: 500 },
      { id: 3, name: "Keyboard", price: 1500 } ];

      
// 1. Add products to cart. 
// 2. Calculate total cart value.
//  3. Apply discount if total > 1000. 
//  4. Remove items from cart.

products.push({id:4,name:"earphone",price:1000});
console.log(products);

let output=products.reduce((total,curr)=>total+=curr.price,0)
console.log(output);

if(output>1000){
    let discount=output*(20/100);
    output-=discount; 
   
}
 console.log(output)


let discount=products.filter(x=>x.price>1000).map(x=>{
    let rs=x.price*(20/100);
    return x.price-rs
})
console.log(discount);


let remove=products.splice()
console.log(remove)