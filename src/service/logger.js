import axios from "axios";

const API_URL = "http:localhost:5000/api/logs";

export async function log(stack, level, pkg, message) {
    try{
        await axios.post(API_URL, { stack, level, package:pkg, message});
        console.log("Log sent.. " , {stack, level, package:pkg, message});

    }catch (error){
        console.error("failed to send log ", error.response?.data || error.message);
        
    }
}