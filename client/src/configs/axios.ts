import axios from "axios";

const apiURI = import.meta.env.VITE_API_URI;

const customAPI = axios.create({
  baseURL: apiURI,
  headers: {
    "Content-Type": "application/json",
  },
});

export default customAPI;
