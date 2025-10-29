import "./menu.css"

import reservation from "../images/Reservation.png"
import category from "../images/category.png"
import FAQ from "../images/FAQ.png"


function Menu() {
    return (
        <>

            <div className="sidebar">
                <div className="logo">
                    <span className="logo-green">Fair</span>
                    <span className="logo-red">Reservations</span>
                </div>
                <div className="menu">
                    <h5>MENU</h5>
                    <ul>
                        <li><img src={reservation} alt=" " /> Reservation</li>
                        <li><img src={category} alt=" " /> FAQ Category</li>
                        <li><img src={FAQ} alt=" " /> FAQ</li>
                    </ul>
                </div>
            </div>
        </>
    )
}

export default Menu