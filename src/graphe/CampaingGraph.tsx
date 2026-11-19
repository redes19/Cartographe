import { useEffect, useRef } from "react";
import type { Campaign } from "../modele/types";
import type { Core } from "cytoscape";
import cytoscape from "cytoscape";
import { styleGraphOfCampaign } from "./graphStyle";

interface CampaignGraphProps {
    campaign: Campaign
}

const dataCampaign = [
                { data: { id: 'a', label: 'a' } },
                { data: { id: 'b', label: 'b' } },
                {
                  data: {
                    id: 'ab',
                    source: 'a',
                    target: 'b'
                  }
                }
            ]


const CampaignGraph = ({campaign}: CampaignGraphProps) => {
    const containerRef = useRef<HTMLDivElement>(null);
    const graphRef = useRef<Core | null>(null);

    useEffect(() => {
        console.log("Création du graph");
        if(containerRef.current == null) return;

        const cy = cytoscape({
            container: containerRef.current,
            elements: dataCampaign,
            style: styleGraphOfCampaign
        })

        graphRef.current = cy;

        return () => {
            console.log("Destruction du graph");
            cy.destroy();
            graphRef.current = null;
        };

    })

    return (
        <div ref={containerRef} className="container-graph" />
    )
}

export default CampaignGraph;