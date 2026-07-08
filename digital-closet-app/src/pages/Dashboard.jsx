import DashboardHero from "../components/DashboardHero";
import DashboardStats from "../components/DashboardStats";
import RecentlyAdded from "../components/RecentlyAdded";
import BrandOverview from "../components/BrandOverview";
import CollectionInsights from "../components/CollectionInsights";
import ActivityFeed from "../components/ActivityFeed";

import "./Dashboard.css"

function Dashboard() {

    return (
        <div className="dashboard">
        
            <DashboardHero />
        
            <DashboardStats />

            <RecentlyAdded />

            <BrandOverview /> 

            <CollectionInsights /> 

            <ActivityFeed />      
        
        </div>
    );

}

export default Dashboard;