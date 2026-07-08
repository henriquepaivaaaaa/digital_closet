import { useEffect, useState } from "react";
import "./ActivityFeed.css";

import {
    IoAddCircleOutline,
    IoCreateOutline,
    IoTrashOutline
} from "react-icons/io5";

const API_BASE = "http://127.0.0.1:5000";

function formatRelativeDate(dateStr) {
    if (!dateStr) return "";
    const date = new Date(dateStr.replace(" ", "T"));
    if (isNaN(date)) return dateStr;

    const diffDays = Math.floor((new Date() - date) / (1000 * 60 * 60 * 24));

    if (diffDays <= 0) return "Today";
    if (diffDays === 1) return "Yesterday";
    if (diffDays < 7) return `${diffDays} days ago`;

    return date.toLocaleDateString("en-US", { month: "short", day: "numeric" });
}

const ICONS = {
    Added: <IoAddCircleOutline />,
    Edited: <IoCreateOutline />,
    Deleted: <IoTrashOutline />,
};

function ActivityFeed() {
    const [activities, setActivities] = useState([]);

    useEffect(() => {
        async function loadActivity() {
            try {
                const res = await fetch(`${API_BASE}/dashboard/activity`);
                if (!res.ok) throw new Error(await res.text());
                const data = await res.json();
                setActivities(data.activity || []);
            } catch (err) {
                console.error(err);
            }
        }
        loadActivity();
    }, []);

    return (
        <section className="activitySection">
            <div className="activityHeader">
                <h2>Recent Activity</h2>
            </div>

            <div className="activityCard">
                {activities.length === 0 && (
                    <div className="activityRow">
                        <div className="activityLeft">
                            <span>No activity yet</span>
                        </div>
                    </div>
                )}

                {activities.map((activity, index) => (
                    <div className="activityRow" key={index}>
                        <div className="activityLeft">
                            <div className="activityIcon">
                                {ICONS[activity.type] || <IoAddCircleOutline />}
                            </div>
                            <span>{activity.type} {activity.item}</span>
                        </div>
                        <span className="activityDate">
                            {formatRelativeDate(activity.date)}
                        </span>
                    </div>
                ))}
            </div>
        </section>
    );
}

export default ActivityFeed;