import HomeScreen from "./screens/HomeScreen"
import CampaignScreen from './screens/campaign/CampaignScreen'
import "./index.css";
import { useState } from "react";
import type { Campaign } from "./modele/types";

function App() {
  const [campaign, setCampaign] = useState<Campaign | null>(null);

  const DisplayPage = () => {

    if(campaign !== null) {
      return (
        <CampaignScreen
          campaign={campaign}
          onUpdateCampaign={setCampaign}
        />
      )
    } else {
      return (
        <div className="home">
          <HomeScreen
            onCreateCampaign={setCampaign}
          />
      </div>
      )
    }

  }

  return (
    <>
      {DisplayPage()}
    </>
  );
}

export default App
