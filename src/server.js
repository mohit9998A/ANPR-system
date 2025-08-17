const app = require("./app")

const PORT = process.env.PORT || 8000

app.listen(PORT,()=>{
  console.log(`Sever is running on port ${PORT}`);
})