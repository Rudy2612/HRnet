import { createSlice } from '@reduxjs/toolkit';

// Charger les données du localStorage
const loadLocalStorage = () => {
    const data = localStorage.getItem('employees');
    return data ? JSON.parse(data) : [];
};

const saveLocalStorage = (list) => {
    localStorage.setItem('employees', JSON.stringify(list));
};

const employeeSlice = createSlice({
    name: 'employee',
    initialState: {
        list: loadLocalStorage(),
    },
    reducers: {
        createEmployee: (state, action) => {
            state.list.push(action.payload);
            saveLocalStorage(state.list);
        }
    },
});

export const { createEmployee } = employeeSlice.actions;
export default employeeSlice.reducer;
