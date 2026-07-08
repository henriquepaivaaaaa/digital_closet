import "./DashboardHero.css";
import { Link } from "react-router-dom";

import {
    IoNotificationsOutline,
    IoAdd
} from "react-icons/io5";

function DashboardHero() {

    return (

        <section className="dashboardHero">

            <div className="dashboardHero_left">

                <p className="dashboardGreeting">
                    Good afternoon, John 👋
                </p>

                <h1>
                    Your closet,<br />
                    organized.
                </h1>

                <p className="dashboardSubtitle">
                    Track your clothing, accessories and more
                    all in one place.
                </p>

                <Link to="/closet" className="dashboardButton">
                    <IoAdd />
                    Open Closet
                </Link>

            </div>

            <div className="dashboardHero_right">

                <div className="dashboardTopBar">

                    <IoNotificationsOutline className="notificationIcon"/>

                    <div className="profileCircle">
                        JD
                    </div>

                </div>

                <div className="dashboardImageGrid">

                    <div className="largeImage placeholder">
                        hoodie
                    </div>

                    <div className="smallImage placeholder">
                        shoes
                    </div>

                    <div className="smallImage placeholder">
                        necklace
                    </div>

                    <div className="floatingImage placeholder">
                        cap
                    </div>

                </div>

            </div>

        </section>

    );

}

export default DashboardHero;