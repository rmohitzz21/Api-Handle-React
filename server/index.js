const express = require('express');
const app = express();

const PORT = 3000;

const products = [
    {id: 1, name: 'Laptop', price: 999.99},
    {id: 2, name: 'Mobile', price: 20000},
    {id: 3, name: 'Tablet', price:  34555.99},
    {id: 4, name: 'SmartWatch', price: 1200.99},
]

app.get('/api/product',(req,res) => {

     if(req.query.search){
        const filterProduct = products.filter(product => product.name.includes(req.query.search));
        res.send(filterProduct);
        return;                      // to avoid sending two responses
     }    

     setTimeout(() => {
        res.send(products);
     },3000);


});

app.listen(PORT, () => {
   console.log(`Server is Running !!`);
});