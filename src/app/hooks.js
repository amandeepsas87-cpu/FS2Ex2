import { useDispatch, useSelector } from "react-redux";

// Thin wrappers so components import from one place. In a TypeScript project
// these would carry RootState / AppDispatch generics.
export const useAppDispatch = () => useDispatch();
export const useAppSelector = useSelector;
