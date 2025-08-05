import axios from "axios";


export const axiosInstance = axios.create({
    baseURL : 'https://api.pushpendrarajpoot.site/',
    timeout : 3000,
    headers:{
        Accept:'application/json',
        'Content-Type' : 'application/josn'
    }
});


axiosInstance.interceptors.request.use(
  (config) => {
    // console.log('🚀 Request:', config);
    return config;
  },
  (error) => {
    // console.error('❌ Request Error:', error);
    return Promise.reject(error);
  }
);

axiosInstance.interceptors.response.use(
  (response) => {
    // console.log('✅ Response:', response);
    return response;
  },
  (error) => {
    // console.error('❌ Response Error:', error.response || error);
    return Promise.reject(error);
  }
);
