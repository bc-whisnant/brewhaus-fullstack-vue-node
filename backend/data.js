const BASE_URL = 'https://api.openbrewerydb.org/v1/breweries'

const fetchBreweries = async(req, res) => {
  try {
    const response = await fetch(BASE_URL)
    if (!response.ok) {
      throw new Error('Failed to fetch breweries')
    } else {
      const data = await response.json()
      return data
    }
  } catch(err) {
    console.log('Error fetching breweries', err)
  }
}

const fetchBreweriesByName = async(req, res) => {
  try {
      const response = await fetch(`${BASE_URL}?by_name=${req}`)
      if (!response.ok) {
        throw new Error('Failed to fetch breweries')
      } else {
        const data = await response.json()
        return data
      }
    } catch(err) {
      console.log('Error fetching breweries', err)
    }
}


export {
  fetchBreweries,
  fetchBreweriesByName
}