import { configureStore } from '@reduxjs/toolkit'
import employeeSlice from "./slice/employeeSlice"

const store = configureStore({
    reducer: employeeSlice,
});

export { store };