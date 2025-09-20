import app from "./app.js"
import connectiontoDB from "./config/dbconnection.js";

const PORT = process.env.PORT || 5005;

app.listen(PORT,async()=>{
    await connectiontoDB();
    console.log(`server is running at ${PORT}`)
})