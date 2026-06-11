import axios from 'axios'

const instance = axios.create({
    baseURL: process.env.REACT_APP_API_BASE_URL || "https://amazon-be-7evd.onrender.com"
})

export default instance
