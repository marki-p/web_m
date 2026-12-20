import { BrowserRouter, Routes, Route } from 'react-router-dom';
import './App.css';
import { CamerasProvider } from './context/CamerasContext';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import Catalog from './pages/Catalog';
import Item from './pages/Item';

function App() {
  return (
    <CamerasProvider>
      <BrowserRouter>
        <div>
          <Header />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/catalog" element={<Catalog />} />
            <Route path="/catalog/:id" element={<Item />} />
          </Routes>
          <Footer />
        </div>
      </BrowserRouter>
    </CamerasProvider>
  );
}

export default App;
