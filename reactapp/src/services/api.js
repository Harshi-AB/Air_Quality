import axios from "axios";


const BASE_URL = "http://localhost:8080/api/airquality";

export const getAllCities = () => axios.get(`${BASE_URL}/allCities`);
export const getCityByName = (cityName) =>
  axios.get(`${BASE_URL}/byCity?cityName=${cityName}`);
export const addCity = (data) => axios.post(`${BASE_URL}/addCity`, data);
export const deleteCity = (id) => axios.delete(`${BASE_URL}/${id}`);
export const getCitiesSortedByDate = () => axios.get(`${BASE_URL}/sortedByDate`);
