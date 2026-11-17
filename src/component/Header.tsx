type HeaderProps = {
  campaignName: string;
};

function Header({ campaignName }: HeaderProps) {
  return (
    <header className="app-header">
      <span className="app-header-title">Cartographe</span>
      <span className="app-header-separator">/</span>
      <span className="app-header-campaign">{campaignName}</span>
    </header>
  );
}

export default Header;