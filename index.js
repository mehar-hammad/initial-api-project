const express = require("express");
const users = require("./MOCK_DATA.json");

const app = express();

const PORT = 8000;
const fs= require("fs");
//middleware
app.use(express.urlencoded({extended:false}));
//routes 

app.get("/users" , (req,res)=>{
    const html =
    `<ul>
      ${users.map((user)=>{
      return `<li>${user.first_name}</li>`;
        }).join("")}
    </ul>`;
    res.send(html);
});

app.get("/api/users" , (req,res) => {
    return res.json(users);
});
// :id = dynamic varible ; for specific path
app.get("/api/users", (req, res) => {
    return res.json(users);
});

// :id = dynamic variable
app.route("/api/users/:id")

.get((req, res) => {
    const id = Number(req.params.id);
    const user = users.find(user => user.id === id);

    if (!user) {
        return res.status(404).json({ message: "User not found" });
    }

    return res.json(user);
})

.put((req, res) => {
    // edit user with id
    return res.json({ status: "pending" });
})

.delete((req, res) => {
    // delete user with id
    return res.json({ status: "pending" });
});

app.post("/api/users", (req, res) => {
    const body = req.body;
    users.push({...body , id: users.length + 1});
    fs.writeFile("./MOCK_DATA.json", JSON.stringify(users),(err, data)=>{

    } )

    // TODO: create new user
    return res.json({ status: "success" , id : users.length });
});

app.listen(PORT, () => console.log ("server started!"));
