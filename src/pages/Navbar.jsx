import { Link } from "react-router-dom";
function Navbar(){
    return(
        <div className="navbar">
            <nav className="navbar-left">
                <Link to='/'>FREE DELIVERY ON ORDERS ABOVE 2026</Link>
            </nav>
        <nav>
             <nav className="navbar-right">
            <Link to='/doqnloadapp'>DOWNLOAD APP</Link>
            <Link to='/trackorder'>TRACKORDER</Link>
            <Link to='/help'>HELP</Link>
        </nav>
        </nav>
        </div>
    )
}
export default Navbar;