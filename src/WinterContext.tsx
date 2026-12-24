import { createContext, useContext } from "react";
import type { ReactNode } from "react";

const WinterContext = createContext(false);

export function WinterProvider({
  active,
  children,
}: {
  active: boolean;
  children: ReactNode;
}) {
  return (
    <WinterContext.Provider value={active}>{children}</WinterContext.Provider>
  );
}

export function useWinterTheme() {
  return useContext(WinterContext);
}
