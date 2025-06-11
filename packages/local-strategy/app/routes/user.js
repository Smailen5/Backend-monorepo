const express = require('express')
const router = express.Router()

router.get('/dashboard', (req, res)=>{
  res.send('dashboard')
})

router.get('/dashboard-2', (req,res)=>{
  res.send('dashboard-2')
})

module.exports = router
