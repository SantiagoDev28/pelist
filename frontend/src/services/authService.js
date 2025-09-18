import api from "../api/apiConnection";

const loginUser = async (email,password) =>{
    try {
        const res = await api.post("/auth/login", {
            user_email: email,
            user_password: password,
        });
        return res.data;
    } catch (error) {
        console.error("Error al iniciar sesión:", error);
        return null;
    }
}

const registerUser = async (name,email,password) => {
    try{
        const res = await api.post("/auth/register",{
            user_name: name,
            user_email: email,
            user_password: password,
        });
        return res.data
    }catch(error){
        console.error("Error al registrar usuario")
    }
}

const AuthService = {
    loginUser,
    registerUser,
}


export default AuthService 