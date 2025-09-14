Avoid CORS issues
WE can Add server into vite cofig.js

server: {
  proxy: {
    '/api': 'http://localhost:3000'
  }
}


🔵 Usestate -> use for state Management 
it is a functional component store and update values that react will be re-render when changed.


🔵 useEffect – For Side Effects

The useEffect Hook allows you to perform side effects in your components.

Some examples of side effects are: fetching data, directly updating the DOM, and timers.


AXIOS : 

Axios is a popular open-source JavaScript library used to make HTTP requests from web browsers or Node.js environments. It simplifies the process of sending asynchronous HTTP requests to REST endpoints, handling responses, and performing various network-related tasks.



    ()()          //IIFE - Immediately Invoked Function Expression