import { fetchGetCarData } from "../../api/getCars";
import { CarModel } from "./CardViewProps";

export const loadCarData = async (
    id: number,
    setCarData: React.Dispatch<React.SetStateAction<CarModel | null>>
) => {
    try {
        await fetchGetCarData(id, setCarData);
    } catch (error) {
        console.error("Error while trying to search for dataf rom the API:", error);
    }
};

export const handlePreviousCar = async (
    carData: CarModel | null,
    setCarData: React.Dispatch<React.SetStateAction<CarModel | null>>
) => {
    if (carData && carData.id > 1) {
        await fetchGetCarData(carData.id - 1,setCarData);
    }
};

export const handleNextCar = async (
    carData: CarModel | null,
    setCarData: React.Dispatch<React.SetStateAction<CarModel | null>>
) => {
    if (carData && carData.id < 10) {
        await fetchGetCarData(carData.id + 1,setCarData);
    }
};