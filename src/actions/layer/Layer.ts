import type { Campaign, Layer } from "../../modele/types";


export function createLayer(id: string, name: string, order: number): Layer {
    if(id === null|| name.length === 0 || order === null) throw new Error("infos manquantes pur créer le Layer");

    return {
        id,
        name,
        order
    }
}

export function getNextLayerOrder(campaign: Campaign): number {
    if(campaign === null) throw new Error("Pas de campagne trouvé");

    const MaxLayerOrder = campaign.layers.reduce((max: number, layer: Layer) => {
        return layer.order > max ? layer.order : max;
    }, 0);

    return MaxLayerOrder + 1;

}