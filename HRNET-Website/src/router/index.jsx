import { BrowserRouter, Routes, Route } from "react-router";

import '../sass/main.scss'

import EmployeeList from '../pages/employee-list';
import EmployeeForm from '../pages/employee-form';

import Header from "../components/UI/header/header";

export default function Router() {
    return (
        <BrowserRouter>

            <Header />

            <Routes>
                <Route path="/employee-list" element={<EmployeeList />} />
                <Route path="/" element={<EmployeeForm />} />
                <Route path="*" element={<EmployeeForm />} />
            </Routes>
        </BrowserRouter>
    )
}
