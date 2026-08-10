import { createContext, useContext, useEffect, useState } from "react";

interface User {
  id: number;
  name: string;
  email: string;
  password: string;
}

interface AuthContextType {
  user: User | null;
  register: (name: string, email: string, password: string) => boolean;
  login: (email: string, password: string) => boolean;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);


export function AuthProvider({ children }: { children: React.ReactNode }) {

  const [user, setUser] = useState<User | null>(null);


  useEffect(() => {

    const savedUser = localStorage.getItem("currentUser");

    if(savedUser){
      setUser(JSON.parse(savedUser));
    }

  }, []);



  const register = (
    name: string,
    email: string,
    password: string
  ) => {


    const existingUsers = JSON.parse(
      localStorage.getItem("users") || "[]"
    );


    const alreadyExist = existingUsers.find(
      (u: User) => u.email === email
    );


    if(alreadyExist){
      return false;
    }


    const newUser: User = {
      id: Date.now(),
      name,
      email,
      password
    };


    localStorage.setItem(
      "users",
      JSON.stringify([
        ...existingUsers,
        newUser
      ])
    );


    return true;

  };




  const login = (
    email:string,
    password:string
  ) => {


    const users:User[] = JSON.parse(
      localStorage.getItem("users") || "[]"
    );


    const foundUser = users.find(
      (u)=> 
        u.email === email &&
        u.password === password
    );


    if(foundUser){

      setUser(foundUser);

      localStorage.setItem(
        "currentUser",
        JSON.stringify(foundUser)
      );

      return true;
    }


    return false;

  };




  const logout = ()=>{

    setUser(null);

    localStorage.removeItem(
      "currentUser"
    );

  };



  return(
    <AuthContext.Provider
      value={{
        user,
        register,
        login,
        logout
      }}
    >
      {children}
    </AuthContext.Provider>
  );

}



export function useAuth(){

  const context = useContext(AuthContext);


  if(!context){
    throw new Error(
      "useAuth must be used inside AuthProvider"
    );
  }


  return context;

}