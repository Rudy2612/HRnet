import { Link } from "react-router";

export default function Header() {
    return (
        <div className="container">
            <Link to="/">
                <h1>HRnet</h1>
            </Link>
        </div>
    )
}
