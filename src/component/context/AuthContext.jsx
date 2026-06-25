import { createContext, useState } from 'react';


const AuthContext = createContext(null);

const AuthContextProvider = ({ children }) => {
  // create states here
  const [user, setUser] = useState(null);

  return (
    <AuthContext.Provider value ={{user: user, setUser : setUser}} >
      {children}
    </AuthContext.Provider>
  )
}

export default AuthContextProvider;
export {
  AuthContext
}

