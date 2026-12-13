const express = require("express");
const app = express();
const cors = require("cors");

app.use(cors());
app.use(express.json());
// import { MongoClient } from 'mongodb';
import { MongoClient, ServerApiVersion } from "mongodb";
const port = process.env.PORT || 5000;
const url = `mongodb+srv://simpleCurdUser:dQll855H3ZGC5Ql3@cluster0.renppiz.mongodb.net/?appName=Cluster0`;
// simpleCurdUser
// dQll855H3ZGC5Ql3
// mongodb+srv://simpleCurdUser:dQll855H3ZGC5Ql3@cluster0.renppiz.mongodb.net/

app.get("/", (req, res) => {
  res.send("crud server is serving");
});

app.listen(port, () => {
  console.log(`crud server is running on port ${port}`);
});