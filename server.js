// imports
const express = require("express") //importing express package
const app = express() // creates a express application
const dotenv = require("dotenv").config() //this allows me to use my .env values in this file
const mongoose = require("mongoose")
const morgan = require('morgan')
const methodOverride = require("method-override")

const Plant = require("./models/plant.js")

app.use(express.static('public')) // my app will serve all static files from public folder
app.use(express.urlencoded({ extended: false }));
app.use(morgan('dev'))
app.use(methodOverride("_method"))
app.set("view engine", "ejs")












async function connectToDB(){ //connection to the database
    try{
        await mongoose.connect(process.env.MONGODB_URI)
        console.log("Connected to Database")
    }
    catch(error){
        console.log("Error Occured",error)
    }
}


connectToDB() // connect to database














// Routes go here
app.get('/test', (req, res) => {
    res.render('test.ejs')
})

// GET /plants
app.get('/plants', async (req, res) => {
  const allPlants = await Plant.find();
  res.render('index.ejs', { plants: allPlants });
});

// GET /plants/new
app.get('/plants/new', (req, res) => {
  res.render('new.ejs');
});

// POST /plants
app.post('/plants', async (req, res) => {
  if (req.body.isIndoor === 'on') {
    req.body.isIndoor = true;
  } else {
    req.body.isIndoor = false;
  }
  await Plant.create(req.body);
  res.redirect('/plants');
});

// GET /plants/:id
app.get('/plants/:id', async (req, res) => {
  const foundPlant = await Plant.findById(req.params.id);
  res.render('show.ejs', { plant: foundPlant });
});

// GET /plants/:id/edit
app.get('/plants/:id/edit', async (req, res) => {
  const foundPlant = await Plant.findById(req.params.id);
  res.render('edit.ejs', { plant: foundPlant });
});

// PUT /plants/:id
app.put('/plants/:id', async (req, res) => {
  if (req.body.isIndoor === 'on') {
    req.body.isIndoor = true;
  } else {
    req.body.isIndoor = false;
  }
  await Plant.findByIdAndUpdate(req.params.id, req.body);
  res.redirect(`/plants/${req.params.id}`);
});

// DELETE /plants/:id
app.delete('/plants/:id', async (req, res) => {
  await Plant.findByIdAndDelete(req.params.id);
  res.redirect('/plants');
});










app.listen(3000,()=>{
    console.log('App is working')
}) // Listen on Port 3000
