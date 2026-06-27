import axios from 'axios';
const API = axios.create({baseURL: 'http://cafeteria-backend-pqev.onrender.com/api',});
export default API;