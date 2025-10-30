import React, {createContext, useContext, useState, useEffect} from "react"
import axios from "axios"

const AuthContext = createContext(null);

export const useAuth = () => {
    return useContext(AuthContext)
}

export const AuthProvider = ({children}) => {
    const [user, setUser]=useState(null)
    const [isLoading, setIsLoading] = useState(true)
    const [token, setToken] = useState("")
    axios.defaults.withCredentials = true; 
    const checkAuthStatus = async()=>{
        try{
            let user = localStorage.getItem('user');
            //console.log(user)
            if(user){
                user = JSON.parse(localStorage.getItem('user'));
                if(new Date().getTime()/1000-user.tokenTime<=15*60){
                    setUser(user.userName);
                    setToken(user.token)
                }else{
                    localStorage.removeItem("user")
                }
            }
         }catch(e){
            console.log(e)
            localStorage.removeItem("user")
         }
        setIsLoading(false);
    }
    useEffect(() => {
        checkAuthStatus();
    }, []);
    const value = {
        username:user,
        isLoading,
        isLoggedIn: !!user,
        token:token
    }

    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

