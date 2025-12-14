let express = require("express");
let port = 2005;
let app = express();
let mongoose = require("mongoose");
let body = require("body-parser");
let cors = require("cors");
let bcrypt = require("bcrypt");

app.use(cors());
app.use(express.json());
app.use(body.json());

mongoose
  .connect(
    "mongodb+srv://subhicksha:subhi24@cluster0.0smugf7.mongodb.net/signups"
  )
  .then(() => {
    console.log("mongoose connect");
  })
  .catch((err) => {
    console.log(err);
  });

let signup = mongoose.model("Signups", {
  Name: String,
  Email: String,
  Password: String,
});

app.post("/signup", async (req, res) => {
  let { Name, Email, Password } = req.body;

  let hashedPassword = await bcrypt.hash(Password, 10);

  let data = new signup({
    Name,
    Email,
    Password: hashedPassword,
  });

  await data.save();

  res.json({ msg: "data saved", data });
});

app.get("/signup", async (req, res) => {
  let data = await signup.find();
  res.json(data);
});

app.put("/signup/:id", async (req, res) => {
  let { Name, Email, Password } = req.body;

  let updateData = {
    Name,
    Email,
  };

  if (Password) {
    updateData.Password = await bcrypt.hash(Password, 10);
  }

  let data = await signup.findByIdAndUpdate(req.params.id, updateData, {
    new: true,
  });

  res.json({ msg: "data updated", data });
});

app.delete("/signup/:id", async (req, res) => {
  await signup.findByIdAndDelete(req.params.id);
  res.json({ msg: "data deleted" });
});

app.listen(port, () => {
  console.log("server running", port);
});
