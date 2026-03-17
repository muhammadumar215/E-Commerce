import axios from "axios";
import { getAccessToken,SetAccessToken } from "./token";
const api = axios.create({
    baseURL: "http://localhost:5000",
    withCredentials:true // send cookies along with requests
});

//request interceptor
api.interceptors.request.use((config) => {
    const accessToken = getAccessToken();
    if(accessToken){
        config.headers['Authorization'] = `Bearer ${accessToken}`;
    }
    return config;
});

// response interceptor

api.interceptors.response.use(
    (response) =>  response , // if response is ok
    async (error) => {
        const originalRequest = error.config; // this contain the original request that is fail
        // If request is already retrying refresh-token, just reject
        if (originalRequest.url.includes("/refresh-token")) {
            return Promise.reject(error);
    }
        if(error.response?.status === 401 && !originalRequest._retry){
            originalRequest._retry=true;
            const res = await api.post('/refresh-token');
            const newaccessToken = res.data?.accessToken;
            //update globally
            SetAccessToken(newaccessToken);
            //update original request
            originalRequest.headers['Authorization'] = `Bearer ${newaccessToken}`;
            return api(originalRequest);
        }
         return Promise.reject(error);
    }
) 


   
 

 
export default api;

/*api.interceptors.response.use(successHandler, errorHandler)
Axios interceptors let you catch every response globally before your code sees it.
successHandler → function called when response is OK (status 200, 201, etc.)
errorHandler → function called when response fails (like 401, 404, 500)*/
//!undefined → true
//error.config contains all the details of the request that just failed: URL, method (GET/POST), headers, body, etc.

//Access token lives in memory, not cookie.
//Refresh token is NEVER read by frontend
//Only browser sends refresh token automatically

//api.default => Default settings for all requests”
//headers.common => Headers that will be sent with every HTTP method (GET, POST, PUT, DELETE…)
//"Authorization"=> This is the HTTP header name:

//config is the request congiguration object that Axios lets you modify before sending..
//It contains everything about the HTTP request before it is sent.

// a typical config look like 
/*{
  url: "/orders",
  method: "get",
  baseURL: "http://localhost:5000/api",
  headers: {
    "Content-Type": "application/json"
  },
  data: {...},       // POST/PUT body
  params: {...},     // query params
  timeout: 0
} */
