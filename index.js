require('dotenv').config()
console.log("Chai or code");
const express = require('express');
const app = express()
const port = 3000

const gitHub = 
    {"message":"API rate limit exceeded for 103.106.200.63. (But here's the good news: Authenticated requests get a higher rate limit. Check out the documentation for more details.)","documentation_url":"https://docs.github.com/rest/overview/resources-in-the-rest-api#rate-limiting"}


app.get('/', (req, res) => {
  res.send('Hello World!')
})

app.get('/twitter', (req, res) => {
    res.send('hiteshdotcom')
})

app.get('/login', (req, res) => {
    res.send('<h1> please login at chai or code</h1>')
})

app.get('/youtube', (req, res) => {
    res.send('<h2> chai aur code</h2>')
})

app.get('/github', (req, res) => {
    res.json(gitHub)
})

app.listen(process.env.PORT, () => {
  console.log(`Example app listening on port ${port}`)
})