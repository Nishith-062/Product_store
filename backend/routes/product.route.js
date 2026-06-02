import express from "express"
import pg from "pg"

const db= new pg.Client({
    user:"postgres",
    password:"Nishith@03",
    database:"learning",
    host:"localhost",
    port:5432
})

db.connect()

const router=express.Router()

router.get("/",async (req,res) => {

    try {
		const products = await db.query("select * from products");
		res.status(200).json({ success: true, data: products });
	} catch (error) {
		console.log("error in fetching products:", error.message);
		res.status(500).json({ success: false, message: "Server Error" });
	}
})

router.post("/",async (req,res)=>{
    const products=req.body
    console.log(products)

    try {
        const result= await db.query("insert into products(name,price,img_url) values($1,$2,$3)",[products.name,products.price,products.image])
		res.status(201).json({ success: true, data: result });
	} catch (error) {
		console.error("Error in Create product:", error.message);
		res.status(500).json({ success: false, message: "Server Error" });
	}
})


router.put("/:id",async(req,res)=>{
    const {id}=req.params;
    const products=req.body
    try {
        const updatedProduct=await db.query("update products set name=$1,price=$2 where id=$3",[products.name,parseInt(products.price),id])
        res.status(200).json({ success: true, data: updatedProduct });
        
    } catch (error) {
        console.log(error);
        res.status(500).json({ success: false, message: "Server Error" });

        
    }
    

})
router.delete("/:id",async (req,res) => {
    const {id}=req.params;
    try {
        await db.query("delete from products where id=$1",[id])
		res.status(200).json({ success: true, message: "Product deleted" });
	} catch (error) {
		console.log("error in deleting product:", error.message);
		res.status(500).json({ success: false, message: "Server Error" });
	}
    
})

export default router