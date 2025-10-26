import Table from '../components/common/table'
import { useSelector } from 'react-redux'

const columns = [
    { label: 'First Name', key: 'first_name', },
    { label: 'Last Name', key: 'last_name', },
    { label: 'Start Date', key: 'start_date', },
    { label: 'Department', key: 'department', },
    { label: 'Date of Birth', key: 'date_of_birth', },
    { label: 'Street', key: 'street', },
    { label: 'City', key: 'city', },
    { label: 'State', key: 'state', },
    { label: 'Zip Code', key: 'zip_code', },
]


export default function EmployeeList() {

    let temporaryData = useSelector((state) => state.list);

    return (
        <div class="container">
            <Table columns={columns} value={temporaryData} />
        </div>
    )
}
