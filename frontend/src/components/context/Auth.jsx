import { Children, createContext } from "react";

export const AuthContext = createContext();

export const AuthProvider = ({ Children }) => {
  const userInfo = localStorage.getItem();
  const [user, setUser] = userState(userInfo);

  const login = (user) => {
    setUser(user);
  };

  const logout = () => {
    localStorage.removeItem("userInfoLms");
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        login,
        logout,
      }}
    >
      {Children}
    </AuthContext.Provider>
  );
};
