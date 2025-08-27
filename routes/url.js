


const express = require("express");
const router = express.Router();
const { handelGenerateNewShortUrl ,handelGetAnalytics,GetElementusingshortid} = require("../controllers/url");

router.post("/", handelGenerateNewShortUrl);
router.get("/analytics/:shortid",handelGetAnalytics);
router.get("/:shortid",GetElementusingshortid);
module.exports = router;



