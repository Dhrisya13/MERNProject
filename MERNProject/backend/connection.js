const mongoose = require('mongoose')

mongoose.connect("mongodb+srv://dhrisyajithesh_db_user:dhrisyajithesh@cluster0.qjauddo.mongodb.net/kmctb2?appName=Cluster0")
  .then(() => {
    console.log('Connected!')
})
.catch((err)=>{
    console.log
})