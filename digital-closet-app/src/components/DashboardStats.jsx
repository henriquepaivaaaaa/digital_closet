import "./DashboardStats.css";
import {
    IoShirtOutline,
    IoPricetagOutline,
    IoGridOutline,
    IoTrendingUpOutline
} from "react-icons/io5";

function DashboardStats() {

    // Temporary values
    // Later these will come from the backend
    const stats = [
        {
            icon: <IoShirtOutline />,
            value: 0,
            label: "Total Items",
            sub: "Your collection"
        },
        {
            icon: <IoPricetagOutline />,
            value: "€0.00",
            label: "Collection Value",
            sub: "Total spent"
        },
        {
            icon: <IoGridOutline />,
            value: 8,
            label: "Brands",
            sub: "Unique brands"
        },
        {
            icon: <IoTrendingUpOutline />,
            value: "€0.00",
            label: "Average Price",
            sub: "Per item"
        }
    ];

    return (

        <section className="dashboardStats">

            {stats.map((stat, index) => (

                <div className="statCard" key={index}>

                    <div className="statIcon">
                        {stat.icon}
                    </div>

                    <h2>{stat.value}</h2>

                    <h4>{stat.label}</h4>

                    <p>{stat.sub}</p>

                </div>

            ))}

        </section>

    );

}

export default DashboardStats;