import "./CollectionInsights.css";

import {
    IoDiamondOutline,
    IoRibbonOutline,
    IoTimeOutline,
    IoCalendarOutline
} from "react-icons/io5";

function CollectionInsights() {

    return (

        <section className="collectionInsights">

            <h2>Collection Insights</h2>

            <div className="insightsGrid">

                <div className="insightCard">

                    <div className="insightIcon">
                        <IoDiamondOutline />
                    </div>

                    <p className="insightLabel">
                        Most Expensive Item
                    </p>

                    <h3>—</h3>

                    <span>€0.00</span>

                </div>

                <div className="insightCard">

                    <div className="insightIcon">
                        <IoRibbonOutline />
                    </div>

                    <p className="insightLabel">
                        Favorite Brand
                    </p>

                    <h3>—</h3>

                    <span>0 items</span>

                </div>

                <div className="insightCard">

                    <div className="insightIcon">
                        <IoTimeOutline />
                    </div>

                    <p className="insightLabel">
                        Newest Purchase
                    </p>

                    <h3>—</h3>

                    <span>No purchases</span>

                </div>

                <div className="insightCard">

                    <div className="insightIcon">
                        <IoCalendarOutline />
                    </div>

                    <p className="insightLabel">
                        Oldest Purchase
                    </p>

                    <h3>—</h3>

                    <span>No purchases</span>

                </div>

            </div>

        </section>

    );

}

export default CollectionInsights;