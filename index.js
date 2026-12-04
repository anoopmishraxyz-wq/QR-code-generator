import express from "express"

// import path from "path"
// import { fileURLToPath } from "url";
// const _filename = fileURLToPath(import.meta.url)
// const _dirname = path.dirname(_filename);

import path from "path"                                  //used to send html file
const _dirname = import.meta.dirname;                    //used to send html file

const app = express();
const port = 3000;

app.use(express.static(path.join(_dirname, "public")));

app.get("/", (req, res)=>{
   res.sendFile(path.join(_dirname, "public", "index.html"));
})

app.listen(port,()=>{
   console.log(`app is listening on port ${port}`)
});