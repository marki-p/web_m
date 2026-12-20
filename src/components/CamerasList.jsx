import CameraCard from './CameraCard';

const cameras = [
  { id: 1, name: "Canon", memory: 32000, zoom: 10 },
  { id: 2, name: "Nikon", memory: 64000, zoom: 24 },
  { id: 3, name: "Sony", memory: 16000, zoom: 8 },
];

function CamerasList() {
  return (
    <section>
      <h2 style={{ textAlign: 'center' }}>Популярні фотоапарати</h2>
      <div className="cards-container">
        {cameras.map((camera) => (
          <CameraCard
            key={camera.id}
            name={camera.name}
            memory={camera.memory}
            zoom={camera.zoom}
          />
        ))}
      </div>
      <button className="view-more-btn">View more</button>
    </section>
  );
}

export default CamerasList;
