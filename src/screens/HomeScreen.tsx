
const HomeScreen = () => {

    return (
        <>
            <div className="home-card">
                <div className="home-head">
                    <img
                      src="/images/logo.png"
                      alt="Logo Cartographe"
                      className="home-emblem"
                    />
                    <h1 className="home-title">Cartographe</h1>
                    <span className="home-subtitle">Le carnet et la carte des tes campagnes</span>
                </div>
                <div className="home-divider"></div>
                <div className="home-actions">
                    <div className="home-option home-option--create">
                        <h2 className="home-option-title">Créer un JDR</h2>
                        <span className="home-descriptif">Ouvre un univers vide, prêt à la création</span>
                        <label className="field-label">
                          Nom de la campagne
                          <input type="text" className="field-input" placeholder="Ex. Made in Abyss"  />
                        </label>
                        <button className="button-campagne button-primary">Créer une Campagne</button>
                    </div>
                    <div className="home-option">
                        <h2 className="home-option-title">Ouvrir un JDR</h2>
                        <span className="home-descriptif">Ouvre un univers à partir d'un fichier json qui affichera une aventure déjà créer</span>
                        <button className="button-campagne button-secondary">Choisir un fichier</button>
                    </div>
                </div>
                <span className="home-footnote">Chaque campagne vit dans son propre fichier JSON. Enregistrement direct sous le navigateur, téléchargement sinon.</span>
            </div>
        </>
    )
}

export default HomeScreen;