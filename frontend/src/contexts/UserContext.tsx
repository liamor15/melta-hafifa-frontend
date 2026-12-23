import { createContext, ReactNode, useState } from "react";

interface User {
  username: string;
  password: string;
  firstname: string;
  lastname: string;
  age: string;
  birthdate: string;
}

interface UserContextType {
    currUser: User | null
    setUser: (user:User | null) => void 
}

export const UserContext = createContext<UserContextType | null>(null)

interface Props {
    children: ReactNode;
}

export const UserProvider = ({ children }: Props ) => {
    const [currUser, setUser] = useState<User | null>(null);
    return (
        <UserContext.Provider value={{ currUser, setUser }}>
            {children}
        </UserContext.Provider>
    )
}

