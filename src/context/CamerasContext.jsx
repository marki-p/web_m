import { createContext, useState } from 'react';

export const CamerasContext = createContext();

export function CamerasProvider({ children }) {
  const [cameras] = useState([
    { id: "1", name: "Canon EOS", memory: 32000, zoom: 10, price: 500, description: "Надійна камера для початківців" },
    { id: "2", name: "Nikon D3500", memory: 64000, zoom: 24, price: 800, description: "Професійний зум та велика пам'ять" },
    { id: "3", name: "Sony Alpha", memory: 16000, zoom: 8, price: 450, description: "Компактна бездзеркальна камера" },
    { id: "4", name: "Fujifilm X-T4", memory: 64000, zoom: 10, price: 950, description: "Ретро-дизайн та топова матриця" },
    { id: "5", name: "Panasonic Lumix", memory: 32000, zoom: 24, price: 600, description: "Ідеальна для відеозйомки" },
    { id: "6", name: "Olympus OM-D", memory: 16000, zoom: 8, price: 400, description: "Легка камера для подорожей" },
  ]);

  return (
    <CamerasContext.Provider value={{ cameras }}>
      {children}
    </CamerasContext.Provider>
  );
}
