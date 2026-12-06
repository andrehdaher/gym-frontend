import { useContext } from "react";
import { TraineesContext } from "../context/traineesContext";

const useTrainees = () => {
  const context = useContext(TraineesContext);

  if (!context) {
    throw new Error(
      "useTrainees must be used within TraineesProvider"
    );
  }

  return context;
};

export default useTrainees;