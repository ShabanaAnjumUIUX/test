const express = require("express");
const mongoose = require("mongoose");
const path = require("path");

const app = express();

app.use(express.json());

/* Serve HTML */
app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "index.html"));
});


/* CONNECT TO MONGODB */

mongoose.connect(
    "mongodb+srv://admin:admin123@practicedb.jfx9z1y.mongodb.net/?appName=PracticeDb"
)
.then(() => {
    console.log("MongoDB Connected");
})
.catch((error) => {
    console.log(error);
});


/* CREATE SCHEMA */

const userSchema = new mongoose.Schema({
    name: String,
    email: String,
    password: String
});


/* CREATE MODEL */

const User = mongoose.model("User", userSchema);


/* REGISTER USER */

app.post("/register", async (req, res) => {

    try {

        const { name, email, password } = req.body;

        const newUser = new User({
            name,
            email,
            password
        });

        await newUser.save();

        res.send("User registered successfully");

    } catch (error) {

        console.log(error);

        res.send("Error registering user");

    }

});


/* READ USERS */

app.get("/users", async (req, res) => {

    const users = await User.find();

    res.json(users);

});


app.put("/update/:id", async (req, res) => {

    try {

        const id = req.params.id;

        const newName = req.body.name;

        await User.findByIdAndUpdate(id, {
            name: newName
        });

        res.send("User updated successfully");

    } catch (error) {

        console.log(error);

        res.send("Error updating user");

    }

});

app.delete("/delete/:id", async (req, res) => {

    try {

        const id = req.params.id;

        await User.findByIdAndDelete(id);

        res.send("User deleted successfully");

    } catch (error) {

        console.log(error);

        res.send("Error deleting user");

    }

});

app.listen(3000, () => {
    console.log("Server running on port 3000");
});