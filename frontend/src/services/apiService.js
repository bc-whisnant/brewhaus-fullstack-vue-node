import axios from  'axios'

const apiClient = axios.create({
  baseURL:'http://localhost:3000',
  headers: {
    'Content-Type': 'application/json'
  }
})

const fetchAllBreweries = () => {
  return apiClient.get('/')
}

const fetchBreweriesByName = (name) => {
  return apiClient.get('/search', {
    params: {
      name
    }
  })
}

export {
  fetchAllBreweries,
  fetchBreweriesByName
}