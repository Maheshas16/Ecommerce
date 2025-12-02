import express from 'express'
import connectDb from './connectDb.js';
import mongoose from 'mongoose';
import bodyParser from 'body-parser';
import cors from 'cors'
import jwt from "jsonwebtoken";
import verifyToken from './verifyToken.js';
import bcrypt from "bcrypt";


let userSchema = mongoose.Schema({
    username: String,
    number: String,
    email: String,
    password: String,
    confirmPassword: String,
    role: {
        type: String,
        default: "member", // ✅ default role
        enum: ["member", "admin"], // optional: restrict possible values
    }
})

let productShema = mongoose.Schema({
    name: String,
    description: String,
    price: String
})

let userModel = new mongoose.model('user', userSchema)
let productModel = new mongoose.model('product', productShema)

connectDb();

let app = express();
app.use(cors());
app.use(bodyParser.json());

const SECRET_KEY = "your_secret_key_here"; // use a strong key or .env variable


app.post('/registeredUser', async (req, res) => {
    console.log("Registered User", req.body);

    try {
        // Check if email OR number already exists
        const alreadyUser = await userModel.findOne({
            $or: [
                { email: req.body.email },
                { number: req.body.number }
            ]
        });

        if (alreadyUser) {
            return res.status(400).json({
                message: "User already exists with this Email or Mobile Number"
            });
        }

        // Hash password
        const hashedPassword = await bcrypt.hash(req.body.password, 10);

        const newUser = new userModel({
            username: req.body.username,
            number: req.body.number,
            email: req.body.email,
            password: hashedPassword,
            confirmPassword: hashedPassword,
            role: req.body.role || "member"
        });

        const result = await newUser.save();
        res.json({ message: "User registered successfully", user: result });

    } catch (error) {
        console.error("Registration error:", error);
        res.status(500).json({ message: "Server error", error: error.message });
    }
});



app.post('/login', async (req, res) => {
    const { email, password } = req.body
    try {
        const user = await userModel.findOne({
            email: email
        });
        if (!user) {
            return res.status(404).json({ "message": "User not found! Please register first" })
        }

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(401).json({ message: "Invalid password!" });
        }

        // Create token
        const token = jwt.sign(
            { email: user.email, role: user.role },  // role is optional when creating jwt during login, role include in payload
            SECRET_KEY,
            { expiresIn: "3h" }
        );

        console.log("Generated token:", token);

        // ✅ Send token + user info to frontend
        res.json({ message: "Login Successful", user, token });
    } catch (err) {
        res.status(500).json({ message: "Server error", error: err.message });
    }
})

app.get('/fetchUsers', verifyToken, async (req, res) => {
    try {
        let users = await userModel.find({ role: "member" });
        res.json({ users });
    }
    catch (error) {
        res.status(500).json({ message: "Server Error", error });
    }
});

app.delete("/deleteUser/:id", verifyToken, async (req, res) => {
    try {
        await userModel.findByIdAndDelete(req.params.id);
        res.json({ message: "User deleted successfully" });
    } catch (error) {
        res.status(500).json({ message: "Server Error", error: error.message });
    }
});

app.get("/user/:id", verifyToken, async (req, res) => {
    try {
        const user = await userModel.findById(req.params.id);
        res.json({ user });
    } catch (error) {
        res.status(500).json({ message: "Server Error", error });
    }
});

app.put("/updateUser/:id", verifyToken, async (req, res) => {
    try {
        await userModel.findByIdAndUpdate(req.params.id, req.body);
        res.json({ message: "User updated successfully" });
    } catch (error) {
        res.status(500).json({ message: "Server Error", error });
    }
});

app.post('/createProduct', async (req, res) => {
    console.log("Created Products", req.body)
    let data = productModel(req.body)
    let product = await data.save()
    res.json({ "message": "product created successfully", "productInfo": product })
})

app.get('/fetchAllProducts', async (req, res) => {
    let data = await productModel.find()
    res.json({ "products": data })
})

app.get('/getSingleProduct/:id', async (req, res) => {
    let { id } = req.params;
    console.log("received single product details call", id)
    let result = await productModel.findById(id)
    console.log("found one product", result)
    res.json({ "message": "found the product", "result": result })
})

app.put('/editSingleProduct/:id', async (req, res) => {
    let { id } = req.params;
    console.log("editing single product", id, req.body)
    let result = await productModel.findOneAndUpdate({ _id: id }, req.body)
    res.json({ "message": "Product Edited successfully", "result": result })
})

app.delete('/deleteSingleProduct/:id', async (req, res) => {
    let { id } = req.params;
    console.log("received single product deleting call", id)
    let result = await productModel.findByIdAndDelete(id)
    console.log("found delete product", result)
    res.json({ 'message': "Product deleted Successfully", "result": result })
})

app.listen(7654, () => {
    console.log("Server started")
})




