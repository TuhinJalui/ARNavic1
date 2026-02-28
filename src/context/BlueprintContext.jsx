import { createContext, useContext, useState } from "react";
import { DEMO_BLUEPRINT } from "../data/demoBlueprint.js";

const BlueprintContext = createContext(null);

export const useBlueprint = () => useContext(BlueprintContext);

export const BlueprintProvider = ({ children }) => {
  const [currentBlueprint, setCurrentBlueprint] = useState(null);
  const [selectedFloor, setSelectedFloor] = useState(0);
  const [destination, setDestination] = useState(null);
  const [isDemo, setIsDemo] = useState(false);

  const loadDemoBlueprint = () => {
    setCurrentBlueprint(DEMO_BLUEPRINT);
    setSelectedFloor(0);
    setIsDemo(true);
  };

  const loadBlueprint = (blueprint) => {
    setCurrentBlueprint(blueprint);
    setSelectedFloor(0);
    setIsDemo(false);
  };

  return (
    <BlueprintContext.Provider
      value={{
        currentBlueprint,
        selectedFloor,
        setSelectedFloor,
        destination,
        setDestination,
        isDemo,
        loadDemoBlueprint,
        loadBlueprint,
      }}
    >
      {children}
    </BlueprintContext.Provider>
  );
};
