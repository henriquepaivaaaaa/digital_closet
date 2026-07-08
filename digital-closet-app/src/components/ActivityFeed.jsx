import "./ActivityFeed.css";

import {
    IoAddCircleOutline,
    IoCreateOutline,
    IoTrashOutline
} from "react-icons/io5";

function ActivityFeed() {

    const activities = [
        {
            icon: <IoAddCircleOutline />,
            text: "Added Essential Hoodie",
            date: "Today"
        },
        {
            icon: <IoAddCircleOutline />,
            text: "Added Jordan 1 High",
            date: "Yesterday"
        },
        {
            icon: <IoCreateOutline />,
            text: "Edited Nike Tech Fleece",
            date: "2 days ago"
        },
        {
            icon: <IoTrashOutline />,
            text: "Deleted Old White T-Shirt",
            date: "4 days ago"
        }
    ];

    return (

        <section className="activitySection">

            <div className="activityHeader">

                <h2>Recent Activity</h2>

            </div>

            <div className="activityCard">

                {activities.map((activity, index) => (

                    <div className="activityRow" key={index}>

                        <div className="activityLeft">

                            <div className="activityIcon">

                                {activity.icon}

                            </div>

                            <span>{activity.text}</span>

                        </div>

                        <span className="activityDate">

                            {activity.date}

                        </span>

                    </div>

                ))}

            </div>

        </section>

    );

}

export default ActivityFeed;