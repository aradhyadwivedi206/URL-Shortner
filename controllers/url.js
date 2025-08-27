const { nanoid } = require("nanoid");
const URL = require("../models/url");

async function handelGenerateNewShortUrl(req, res) {
    console.log("DEBUG req.body:", req.body);

    if (!req.body || !req.body.url) {
        return res.status(400).json({ error: "URL is required" });
    }

    const { url } = req.body;
    const shortId = nanoid(8);

    await URL.create({
        shortid: shortId,
        redirectUrl: url,
        visithistory: [],
    });

    return res.status(201).json({ id: shortId });
}

async function handelGetAnalytics(req,res){
  const shortid=req.params.shortid;
  const result=await URL.findOne({shortid});
  return res.json({
    totalclicks:result.visithistory.length,
    analytics:result.visithistory,

  })
}

async function GetElementusingshortid(req,res){
   const shortid=req.params.shortid;
   const entry=await URL.findOneAndUpdate(
    {shortid},
    {
        $push:{
            visithistory:{
                timestamps:Date.now(),
            },
        },
    }
   )
   res.redirect(entry.redirectUrl);
}

module.exports = { handelGenerateNewShortUrl
  ,handelGetAnalytics,
  GetElementusingshortid,
 };
