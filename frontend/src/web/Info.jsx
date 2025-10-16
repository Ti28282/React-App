import axios from "axios"



export const Get = () => {
    
    return axios.get("http://localhost:1324/statistic")
    .then(resp => resp.data)
    .catch(error => {
      console.error(error);
      return [];
    });
}

/* 

{
   name-site: "youtube" 
   visit: 23 
   color: special

}


*/