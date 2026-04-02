const express = require("express")
const mongoose = require("mongoose")

 const app = express()

app.use(express.json())


mongoose.connect("mongodb://127.0.0.1:27017/flikart")
    .then(()=>{
        console.log("Sucessful connection");
        
    })
    .catch(()=>{
        console.log("Error while connection");
        
    })







const productSchema = mongoose.Schema({
    title:{
        type : String,
        required :true
    },
    
    price:{
        type: Number,
        required: true
    },
    category:{
        type:String,
        required : true
    },

    brand:{
        type:String,
        required : true
    }
})



const product = mongoose.model("product",productSchema)




app.post('/product',async(req,res)=>{
    const {title,price,category,brand} = req.body

    const ProductData  = {title,price,category,brand}

    try{
     const   newproduct = new product(ProductData)
   await  newproduct.save()
     res.status(200).json(newproduct)
    }
    catch(err){
        res.status(500).send(err)
    }
})



app.post('/product/bluk',async(req,res)=>{


    const products = req.body


    try{
        const newProduct = await product.insertMany(products)

        
        res.status(201).json({
            message : 'Multiple data is added'
        })
        
    }
    catch(err){
        res.status(500).send(err)
    }
})


app.get('/product',async(req,res)=>{
    try{
        const product = await product.find()
        if(!product){
            return res.status(404).send("product not found ")
        }

        res.status(202).send(product)
    }
    catch(err){
        res.status(500).send(err)
    }
})


app.get('/product/:id',async(req,res)=>{
        try{

            const productId  = req.params.id;
            const product = await product.findById(productId)


         if(!product){
            return res.status(404).send("product not found ")
        }

        res.status(202).send(product)
        }

        
        catch(err){
            res.status(500).send(err)
        }
})


app.get('/product/:category/:brand',async(req,res)=>{
    try{
        const {catagory , brand} = res.params

        const product  = await product.find({catagory:"catagory",brand: "brand"})

         if(!product){
            return res.status(404).send("product not found ")
        }

        res.status(202).send(product)

    }
     catch(err){
            res.status(500).send(err)
        }
})


app.listen(PORT, () => {
  console.log("Server running on port", PORT)
})

