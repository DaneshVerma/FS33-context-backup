import { useContext } from "react";
import { DataContext } from "../context/DataContext";

const ProfileCard = () => {
  const {
    data: { name, age, city },
  } = useContext(DataContext);
  console.log(name, city, age);

  return (
    <div>
      ProfileCard
      <h1>{name}</h1>
      <h1>{age}</h1>
      <h1>{city}</h1>
    </div>
  );
};

export default ProfileCard;
