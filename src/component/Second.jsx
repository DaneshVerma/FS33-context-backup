import React from "react";
import { useContext } from "react";
import { DataContext } from "../context/DataContext";

const Second = () => {
  const { name } = useContext(DataContext);
  return <div>{name}</div>;
};

export default Second;
