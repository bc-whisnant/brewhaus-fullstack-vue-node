import { defineStore } from "pinia"
import {  fetchAllBreweries, fetchBreweriesByName } from '../services/apiService'

export const useBreweriesStore = defineStore("breweries", {
  state: () => ({
    breweries: [],
    filteredBreweries: [],
    breweriesLoading: false,
    errorFetchingBreweries: false,
    currentPage: 1,
  }),
  getters: {
    allBreweries: (state) => state.breweries,
    fetchHasError: (state) => state.errorFetchingBreweries,
  },
  actions: {
    async fetchBreweries() {
      this.breweriesLoading = true
      try {
        const response = await fetchAllBreweries()
        if (response.statusText !== 'OK') {
          this.errorFetchingBreweries = true
          throw new Error("Failed to fetch breweries")
        } else {
          this.breweries = response.data
          this.breweriesLoading = false
        }
      } catch (err) {
        this.errorFetchingBreweries = true
        console.log("err fetching breweries", err)
      }
    },
    async fetchBreweriesBasedOnSearch(name) {
      this.breweriesLoading = true
      try {
        const response = await fetchBreweriesByName(name)
        if (response.statusText !== 'OK') {
          this.errorFetchingBreweries = true
          throw new Error("Failed to fetch breweries")
        } else {
          this.breweriesLoading = false
          this.filteredBreweries = response.data
        }
      } catch (err) {
        this.errorFetchingBreweries = true
        console.log("err fetching breweries", err)
      }
    },
    resetFilteredBreweries() {
      this.filteredBreweries = []
    },
    updatePagination(val) {
      this.currentPage = val
    }
  }
})
