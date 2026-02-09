import axios from "axios";
import * as SecureStore from 'expo-secure-store';
import { createContext, useContext, useEffect, useState } from "react";

interface AuthProps{
    authState?:{token:string | null; authenticated:boolean | null};
    onRegister?: (name:string,email:string,password:string)=>Promise<any>;
    onLogin?: (email:string,password:string)=>Promise<any>;
    onLogout?: ()=>Promise<any>;
}

const TOKEN_KEY = 'my-jwt';
// export const API_URL = "https://api.developbetterapps.com";
export const API_URL = "http://localhost:3000/api";
const AuthContext = createContext<AuthProps>({});


export const useAuth = () =>{
    return useContext(AuthContext);
}

export const AuthProvider = ({children}:any) =>{
    const [authState,setAuthState] = useState<{
        token:string | null,
        authenticated:boolean | null
    }>({
        token:null,
        authenticated:null
    })
     

    useEffect(()=>{
        const loadToken = async ()=>{
            const token = await SecureStore.getItemAsync(TOKEN_KEY);
            console.log("token:",token);

            if(token){
                axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;

                setAuthState({
                    token:token,
                    authenticated:true
                })
            }
        }

        loadToken();
    },[]);

    const register = async(name:string,email:string,password:string)=>{
        try {
            return await axios.post(`${API_URL}/users`,{email,password});
        } catch (error) {
            return {error:true,msg:(error as any).response.data.msg};
        }
    }

    const login = async(email:string,password:string)=>{
        console.log("Login",email,password);
        try {
            const result =  await axios.post(`${API_URL}/login`,{email,password});
            console.log("Authenticated",result);
            setAuthState({
                token:result.data.token,
                authenticated:true
            });

            axios.defaults.headers.common['Authorization'] = `Bearer ${result.data.token}`;

            await SecureStore.setItemAsync(TOKEN_KEY,result.data.token);

            return result;

        } catch (error) {
            return {error:true,msg:(error as any).response.data.msg};
        }
    }


    const logout = async()=>{
        await SecureStore.deleteItemAsync(TOKEN_KEY);

        axios.defaults.headers.common['Authorization'] = "";

        setAuthState({
            token:null,
            authenticated:false
        });
    };

    const value = {
        authState,
        onRegister:register,
        onLogin:login,
        onLogout:logout
    }
    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}