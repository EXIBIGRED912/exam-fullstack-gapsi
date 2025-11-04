import { useEffect, useState } from "react";
import Welcome from "./components/Welcome";
import Proveedores from "./components/Proveedores";

const getInitialScreen = () =>
  localStorage.getItem("seenWelcome") === "1" ? "list" : "welcome";

export default function App() {
  const [screen, setScreen] = useState(getInitialScreen());

  const goToList = () => {
    localStorage.setItem("seenWelcome", "1");
    setScreen("list");
  };

  const goToWelcome = () => {
    localStorage.removeItem("seenWelcome");
    setScreen("welcome");
  };

  return screen === "welcome" ? (
    <Welcome onContinue={goToList} />
  ) : (
    <Proveedores onBack={goToWelcome} />
  );
}
