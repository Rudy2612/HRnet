import React, { useEffect, useState } from 'react'
import './table.css'
import SortUp from '../../../assets/icons/sortUp';
import SortDown from '../../../assets/icons/sortDown';
import Select from '../select/select';
import DebounceSearch from './debounceSearch';
import Pagination from './pagination';
import Fuse from "fuse.js";

const limitEntries = [
    {
        "label": "10",
        "value": 10
    },
    {
        "label": "50",
        "value": 50
    },
    {
        "label": "100",
        "value": 100
    },
    {
        "label": "All",
        "value": 100000000
    }
]

function filterData(search, data) {
    if (search.length === 0) return data;

    const options = {
        keys: ["first_name", "last_name"],
        threshold: 0.4,
    };

    const fuse = new Fuse(data, options);
    const result = fuse.search(search).map(r => r.item);

    return result;
}

function sortData(data, champDeTri, ordre = 'ASC') {
    const tableauCopie = data.slice();

    tableauCopie.sort((a, b) => {
        const valeurA = a[champDeTri] ?? '';
        const valeurB = b[champDeTri] ?? '';

        if (ordre.toUpperCase() === 'ASC') {
            return valeurA.localeCompare(valeurB);
        } else if (ordre.toUpperCase() === 'DESC') {
            return valeurB.localeCompare(valeurA);
        }
        return 0;
    });

    return tableauCopie;
}


export default function Table({ value, columns = [] }) {

    let [data, setData] = useState([]);
    let [sort, setSort] = useState({ key: columns[0].key, direction: "ASC" });
    let [search, setSearch] = useState('');


    let [limit, setLimit] = useState(10);
    let [page, setPage] = useState(1);

    useEffect(() => {
        let resultFilteted = filterData(search, value)
        let resultSorted = sortData(resultFilteted, sort.key, sort.direction)
        setData(resultSorted);
    }, [value, sort, search])


    const handleFilter = (key) => {
        if (sort.key !== key)
            setSort({ key: key, direction: 'ASC' })
        else
            if (sort.direction === 'DESC') {
                setSort({ key: key, direction: 'ASC' })
            }
            else {
                setSort({ key: key, direction: 'DESC' })
            }
    }

    return (
        <>
            <div className='table__options'>
                <div className='list__header--align'>
                    <span>Show</span>
                    <Select options={limitEntries} onChange={(e, a) => { setLimit(a) }} value={limit} />
                    <span>Entries</span>
                </div>

                <div className='list__header--align'>
                    <span>Search :</span>
                    <DebounceSearch value={search} onChange={setSearch} />

                </div>
            </div>

            <table className='table'>
                <thead>
                    <tr>
                        {columns.map((e) => {
                            return (

                                <th onClick={() => handleFilter(e.key)}>
                                    <div className='table-property'>
                                        <label>{e.label}</label>

                                        <div className='table__sort'>
                                            <SortUp fill={(sort.key === e.key && sort.direction === "ASC") ? "#7A80DE" : "#0000000"} />
                                            <SortDown fill={(sort.key === e.key && sort.direction === "DESC") ? "#7A80DE" : "#0000000"} />
                                        </div>
                                    </div>
                                </th>
                            )
                        })}
                    </tr>
                </thead>

                {data.map((val, index) => {
                    if (((page - 1) * limit) - 1 < index && ((page) * limit) > index) {
                        return (
                            <tr className={`table__item ${index % 2 === 0 ? "table__item--color" : ""}`}>
                                {columns.map((c) => {
                                    let value = val[c.key];
                                    if (typeof value === "string" && !isNaN(Date.parse(value))) {
                                        value = new Date(value).toLocaleDateString();
                                    }
                                    return (<td>{value}</td>)
                                })}
                            </tr>
                        )
                    }
                })}
            </table >

            Showing {((page - 1) * limit) + 1} to {page * limit > data.length ? data.length : page * limit} of {data.length} entries

            <Pagination page={page} NbPage={value.length / limit} setPage={setPage} />

        </>
    )
}
