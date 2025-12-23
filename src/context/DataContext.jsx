import { useState } from "react";
import { createContext } from "react";

export const DataContext = createContext(null);

export function DataProvider({ children }) {
  const [data, setdata] = useState({
    name: "Ravi",
    age: 24,
    city: "Bangalore",
  });

  return (
    <DataContext.Provider value={{ data, setdata, name: "chacha" }}>
      {children}
    </DataContext.Provider>
  );
}
