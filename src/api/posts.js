import axios from "axios";


//Função para buscar os dados
export default fetchPosts = async () =>{
    const response = await axios.get("https://6893f9a5be3700414e11a961.mockapi.io/users")
    return response.data //Retorna os dados (array de users)
}

//Função para enviar um novo usuário
export const criarUsuario = async(novoUsuario)=>{
    const response = await axios.post("https://6893f9a5be3700414e11a961.mockapi.io/users",novoUsuario)
    return response.data
}