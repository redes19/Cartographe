import { useState } from 'react';
import Header from '../../component/Header'
import type { Campaign } from '../../modele/types';
import './campaign.css';
import { createLayer, getNextLayerOrder } from '../../actions/layer/Layer';
import { createNodeBase } from '../../actions/node/Node';
import { createStep } from '../../actions/step/Step';
import { insertLayerInCampaign, insertNodeInCampaign } from '../../actions/campaign/Campaign';
import CampaignGraph from '../../graphe/CampaingGraph'

interface CampaignScreenProps {
    campaign: Campaign
    onUpdateCampaign: (newCampaign : Campaign) => void;
}

const CampaignScreen = ({campaign, onUpdateCampaign}: CampaignScreenProps) => {
    const [error, setError] = useState("");
    const [nodeName, setNodeName] = useState("");
    const [nodeDescription, setNodeDescription] = useState("");
    const [layerName, setLayerName] = useState("");

    function addLayerAndNodeToStartCampaign () {
        const layerId = crypto.randomUUID();
        const nodeId = crypto.randomUUID();

        try {
            const nextOrder = getNextLayerOrder(campaign);

            const layer = createLayer(layerId, layerName, nextOrder);
            const nodeBase = createNodeBase(nodeId, nodeName, nodeDescription, "",  "pret");

            const stepNode = createStep(nodeBase, layer.name, "depart", [],  []);

            let newCampaignWithLayer = insertLayerInCampaign(campaign, layer);
            let newCampaignWithNode = insertNodeInCampaign(newCampaignWithLayer, stepNode);
            
            onUpdateCampaign(newCampaignWithNode);
            
        } catch (error: any) {
            setError(error.message);
        }

    }


    return (
        <>
            <Header
                campaignName={campaign.name}
            />
            {campaign.nodes.length === 0 ? 
                <div className='campaign'>
                    <h1>Cartographe</h1>
                    <div className='initCampaign'>
                        <p>Initialiser votre campagne</p>
                        <label>
                            Nom du premier node
                            <input 
                                type="text" 
                                placeholder='Ex. Orth'
                                value={nodeName}
                                onChange={(e) => {setNodeName(e.target.value)}}
                            />
                        </label>
                        <label>
                            Description de la node
                            <input 
                                type="text" 
                                placeholder='Description'
                                value={nodeDescription}
                                onChange={(e) => {setNodeDescription(e.target.value)}}
                            />
                        </label>
                        <label>
                            Nom de la première couche
                            <input 
                                type="text" 
                                placeholder='Ex. Couche 1'
                                value={layerName}
                                onChange={(e) => {setLayerName(e.target.value)}}
                            />
                        </label>
                        <button className='button-primary' onClick={addLayerAndNodeToStartCampaign}>Create first node</button>
                        {error && <p>{error}</p>}
                    </div>
                </div>
            :
            <div>
                <CampaignGraph
                    campaign={campaign}
                />
            </div>   
        }
        </>
    )
}

export default CampaignScreen;