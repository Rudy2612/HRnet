import PropTypes from "prop-types"

export default function Pagination({ page = 2, NbPage = 10, setPage }) {

    return (
        <div className='table__pagination'>
            <span onClick={() => setPage(page - 1 > 0 ? page - 1 : page)}>Prev</span>

            {Array.from({ length: Math.ceil(NbPage) }).map((_, index) => {
                let num = index + 1;
                if (num >= page - 1 && num <= page + 1)
                    return (
                        <button key={num} onClick={() => setPage(num)} disabled={num === page}>
                            {num}
                        </button>
                    )
            })}

            <span onClick={() => setPage(page < NbPage ? page + 1 : page)}>Next</span>
        </div>
    )
}

Pagination.propTypes = {
    page: PropTypes.number,
    NbPage: PropTypes.number,
    setPage: PropTypes.func,
};
