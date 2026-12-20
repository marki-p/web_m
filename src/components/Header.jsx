import { Link } from 'react-router-dom';

function Header() {
  return (
    <header className="header">
      <b>CameraShop</b>
      <nav>
        <Link to="/">Home</Link>
        <Link to="/catalog">Catalog</Link>
      </nav>
    </header>
  );
}

export default Header;
