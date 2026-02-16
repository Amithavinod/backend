//importing
const express=require("express")
require("./connection")
var StuModel=require("./model/student")
var cors=require('cors')


var app = express()

// Adds headers: Access-Control-Allow-Origin: *
app.use(cors())


//mid
app.use(express.json())

//api creation
app.get('/', (req, res) => {
  res.send('Hello niya')
})

app.get('/sample', (req, res) => {
  res.send('trial api')
})

app.post('/add',(req,res) =>{
  StuModel(req.body).save()
  res.send('data added')
})

app.get('/view',async(req,res) =>{
  var data=await StuModel.find()
  res.send(data)
})

app.delete('/remove/:id',async(req,res) =>{
  await StuModel.findByIdAndDelete(req.params.id)
  res.send("data deleted")
})

app.put('/update/:id',async(req,res) =>{
  await StuModel.findByIdAndUpdate(req.params.id,req.body)
  res.send("data updated")
})

//port setting
app.listen(3004, () => {
  console.log('Server is running on http://localhost:3004')
})