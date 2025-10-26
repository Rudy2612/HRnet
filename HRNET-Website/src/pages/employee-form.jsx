import { useState } from 'react'
import Input from '../components/common/input/input'
import Select from '../components/common/select/select';

import state from "../data/json/state.json"
import department from "../data/json/department.json"
import Button from '../components/common/button/button';
import Fieldset from '../components/common/fieldset/fieldset';
import Modal from '../components/common/modal/modal';

import DateInput from '../components/common/dateInput';
import { useDispatch } from 'react-redux';
import { createEmployee } from '../../store/slice/employeeSlice';
import { Link } from 'react-router';


export default function EmployeeForm() {

    let dispatch = useDispatch();

    let [form, setForm] = useState({});
    let [modalIsOpen, setModalIsOpen] = useState(false);

    const handleChange = (id, value) => {
        setForm((prevState) => { return ({ ...prevState, [id]: value }) })
    }

    const handleChangeDate = (id, date) => {
        setForm((prevState) => { return ({ ...prevState, [id]: date.toISOString() }) })
    }

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!form.first_name || !form.last_name) return null;

        dispatch(createEmployee(form));
        setModalIsOpen(true);
        setForm({});
    }

    return (
        <>
            <div className="container-500">

                <Link to={"employee-list"} className='text-center'>View Current Employees</Link>

                <h2>Create Employee</h2>

                <form
                    className='home__form'
                    action="#"
                    id="create-employee"
                    onSubmit={handleSubmit}
                >

                    <Input label={"First Name"} id="first_name" onChange={handleChange} value={form.first_name} />

                    <Input label={"Last Name"} id="last_name" onChange={handleChange} value={form.last_name} />

                    <DateInput label={"Date of Birth"} value={form.date_of_birth} onChange={(value) => handleChangeDate("date_of_birth", value)} />

                    <DateInput label={"Start Date"} value={form.start_date} onChange={(value) => handleChangeDate("start_date", value)} />

                    <Fieldset legend={"Address"}>

                        <Input label={"Street"} id="street" onChange={handleChange} value={form.street} />
                        <Input label={"City"} id="city" onChange={handleChange} value={form.city} />

                        <Select label={"State"} id='state' options={state} onChange={handleChange} value={form.state} fullWidth />

                        <Input label={"Zip code"} id="zip_code" onChange={handleChange} value={form.zip_code} type='number' />

                    </Fieldset>

                    <Select label={"Department"} id='department' options={department} onChange={handleChange} value={form.department} fullWidth />

                    <div className='flex-center'>
                        <Button text={"Save"} />
                    </div>
                </form>

            </div>

            <Modal
                open={modalIsOpen}
                onConfirm={() => setModalIsOpen(false)}
            >
                <p>Employee Created!</p>
            </Modal>

        </>
    )
}
