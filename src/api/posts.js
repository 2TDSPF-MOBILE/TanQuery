import axios from "axios";

export default fetchPosts = async () =>{
    const response = await axios.get("https://68920b4e447ff4f11fbeed6b.mockapi.io/users")
    return response.data //Retorna os dados (array de users)
}