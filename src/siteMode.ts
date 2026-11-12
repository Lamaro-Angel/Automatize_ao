import { createContext, useContext } from "react";

/** true = todas as secções; false = só menu, topo, setores e rodapé. */
export const SiteModeContext = createContext<boolean>(true);
export const useFullSite = () => useContext(SiteModeContext);
