const express = require("express");
const ejs = require("ejs");
const path = require("path");
const app = express();
const port = 8001;

const urlRoute = require("./routes/url");
const { connectToMongodb } = require("./connection");
const URL = require("./models/url");

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// MongoDB connection
connectToMongodb("mongodb://127.0.0.1:27017/short-url")
  .then(() => console.log("MongoDB is connected"))
  .catch((err) => console.error("MongoDB connection failed", err));

// EJS setup
app.set("view engine", "ejs");
app.set("views", path.resolve("./views"));

// Routes
app.use("/url", urlRoute);

app.get("/test", async (req, res) => {
  try {
    const allUrls = await URL.find({});
    res.render("home", { allUrls });
  } catch (err) {
    console.error(err);
    res.status(500).send("Error loading home page");
  }
});

// Redirect route
app.get("/url/:shortid", async (req, res) => {
  try {
    const shortid = req.params.shortid;
    const entry = await URL.findOneAndUpdate(
      { shortid },
      {
        $push: {
          visithistory: {
            timestamp: new Date(),
          },
        },
      },
      { new: true }
    );

    if (!entry) return res.status(404).send("Short URL not found");

    res.redirect(entry.redirectUrl);
  } catch (err) {
    console.error(err);
    res.status(500).send("Error redirecting");
  }
});

// Start server
app.listen(port, () => console.log("Server started on port", port));
