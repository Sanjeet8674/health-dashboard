import { createContext, useContext, useState } from "react";

const HealthContext = createContext();

export const HealthProvider = ({ children }) => {
    const [steps, setSteps] = useState(987);
    const [waterIntake, setWaterIntake] = useState(68);
    const [hydrationHistory, setHydrationHistory] = useState([50, 60, 55, 70, 65, 68]); // Dummy history

    const logSteps = () => {
        setSteps(prev => prev + 500);
    };

    const logWater = () => {
        setWaterIntake(prev => prev + 250); // Add 250cc (typical glass)
    };

    return (
        <HealthContext.Provider value={{ steps, logSteps, waterIntake, logWater }}>
            {children}
        </HealthContext.Provider>
    );
};

export const useHealth = () => useContext(HealthContext);
