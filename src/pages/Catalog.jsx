import { useContext, useState } from 'react';
import { CamerasContext } from '../context/CamerasContext';
import CameraCard from '../components/CameraCard';
import Select from '../components/Select';
import PrimaryButton from '../components/PrimaryButton';

function Catalog() {
  const { cameras } = useContext(CamerasContext);
  const [search, setSearch] = useState('');
  const [memoryFilter, setMemoryFilter] = useState('all');
  const [zoomFilter, setZoomFilter] = useState('all');

  const memoryOptions = [
    { value: 'all', label: 'Всі' },
    { value: '16000', label: '16000 МБ' },
    { value: '32000', label: '32000 МБ' },
    { value: '64000', label: '64000 МБ' },
  ];

  const zoomOptions = [
    { value: 'all', label: 'Всі' },
    { value: '8', label: '8x' },
    { value: '10', label: '10x' },
    { value: '24', label: '24x' },
  ];

  const handleReset = () => {
    setSearch('');
    setMemoryFilter('all');
    setZoomFilter('all');
  };

  const filteredCameras = cameras.filter((camera) => {
    const matchesSearch = camera.name.toLowerCase().includes(search.toLowerCase());
    const matchesMemory = memoryFilter === 'all' || String(camera.memory) === memoryFilter;
    const matchesZoom = zoomFilter === 'all' || String(camera.zoom) === zoomFilter;
    return matchesSearch && matchesMemory && matchesZoom;
  });

  return (
    <div>
      <div className="filter-bar">
        <Select
          label="Пам'ять"
          value={memoryFilter}
          onChange={(e) => setMemoryFilter(e.target.value)}
          options={memoryOptions}
        />
        <Select
          label="Зум"
          value={zoomFilter}
          onChange={(e) => setZoomFilter(e.target.value)}
          options={zoomOptions}
        />
        <input
          type="text"
          placeholder="Пошук за назвою..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <PrimaryButton onClick={handleReset}>Apply / Reset</PrimaryButton>
      </div>

      <div className="cards-container">
        {filteredCameras.map((camera) => (
          <CameraCard key={camera.id} camera={camera} />
        ))}
      </div>
    </div>
  );
}

export default Catalog;
