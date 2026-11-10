import { useContext } from "react";
import { FilterContext } from "../context/FilterContext";
import type { FilterContextType } from "../types/filter";

export function useFilter(): FilterContextType {
    const context = useContext(FilterContext);

    if (!context) {
        throw new Error("useFilter має використовуватися виключно всередині FilterProvider");
    }

    return context;
}