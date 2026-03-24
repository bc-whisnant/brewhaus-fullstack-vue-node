import { fetchBreweries, fetchBreweriesByName } from './data.js'
import express from 'express'
import cors from 'cors'
import bodyParser from 'body-parser'


const app = express()

app.use(cors())

app.use(bodyParser.json());
app.use(
  bodyParser.urlencoded({
    extended: true,
  }),
)

const port = 3000

app.get('/', async (req, res) => {
  let items = await fetchBreweries()
  res.send(items)
})

app.get('/search', async (req, res) => {
  const { name } = req.query
  let items = await fetchBreweriesByName(name)
  res.send(items)
})


app.listen(port, () => {
  console.log('server is running here')
})