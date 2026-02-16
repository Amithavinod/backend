const mongoose = require('mongoose');

mongoose.connect('mongodb+srv://amithavinod:Amitha123@cluster0.sl7bepc.mongodb.net/mernict?appName=Cluster0')
  .then(() =>{

   console.log('Connectedd!');
  })
  .catch((err)=>{
    console.log(err)
  })