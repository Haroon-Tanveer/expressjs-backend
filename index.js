const express = require('express')
const app = express()
const port = 3000



const bird= require('./bird');
app.use('/apo', bird ); 


app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
});