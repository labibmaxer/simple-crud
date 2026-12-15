import express from "express";
import cors from "cors";
import { MongoClient, ServerApiVersion, ObjectId } from "mongodb";

const app = express();
const port = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());
// import { MongoClient } from 'mongodb';

const url = `mongodb+srv://simple-crud:1mxMeO2bJU0WG80L@cluster0.renppiz.mongodb.net/?appName=Cluster0`;
// simple-crud
// 1mxMeO2bJU0WG80L
// mongodb+srv://simple-crud:1mxMeO2bJU0WG80L@cluster0.renppiz.mongodb.net/
const client = new MongoClient(url, {
  serverApi:{
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  } 
});
const run = async () => {
try{
        await client.connect();

              const database = client.db("simple-crud");
              const usersCollection = database.collection("users");

              app.get("/users", async (req, res) => {
                const cursor = usersCollection.find();
                const result = await cursor.toArray();
                res.send(result);
              });

             app.get("/users/:id", async (req, res) => {

               console.log(req.params);
               const  id  = req.params.id;
               const query = { _id: new ObjectId(id) };
               const user = await usersCollection.findOne(query);
               res.send(user);
             });
             
            app.patch("/users/:id", async (req, res) => {
              const id = req.params.id;
            })


             app.post("/users", async (req, res) => {
               const newUser = req.body;
               console.log("new user", newUser);
               const result = await usersCollection.insertOne(newUser);
               res.send(result);
             });
                app.delete("/users/:id", async (req, res) => {
                  const id = req.params.id;
                  const query = { _id: new ObjectId(id) };
                  const result = await usersCollection.deleteOne(query);
                  res.send(result);
                });

        await client.db("admin").command({ ping: 1 });
}
finally{
           
}

}
run().catch(console.dir);
app.get("/", (req, res) => {
  res.send("crud server is serving");
});

app.listen(port, () => {
  console.log(`crud server is running on port ${port}`);
});


