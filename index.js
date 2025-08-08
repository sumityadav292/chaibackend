const express = require('express')
const app = express()
const port = 3000

app.get('/', (req, res) => {
  res.send('Hello World!')
})
app.get('/about', (req, res) => {
  res.send('About Page of yadav ')
})
app.get('/contact', (req, res) => {
  res.send('Contact Page of yadav ')   
 })
 app.get('/youtube', (req, res) => {
  res.send('<h2>Help Page of yadav</h2>')
 })

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
