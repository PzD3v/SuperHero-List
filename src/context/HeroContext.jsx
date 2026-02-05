import { createContext, useReducer } from "react";
import { heroReducer, heroInitialState } from "../reducers/heroReducer";

// 1. CREAR EL CANAL: Es como crear la estación de radio.
const HeroContext = createContext();
// 2. EL PROVEEDOR: Es la antena que transmite los datos a los componentes "hijos".
const HeroProvider = ({ children }) => {
  // Aquí es donde sucede la magia: unimos el Reducer con el Contexto
  const [state, dispatch] = useReducer(heroReducer, heroInitialState);

  return (
    // El "value" es lo que cualquier componente podrá escuchar
    <HeroContext.Provider value={{state, dispatch}}>
      {children}
    </HeroContext.Provider>
  );
};

export {HeroContext}
export default HeroProvider;