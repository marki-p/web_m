function CameraCard({ name, memory, zoom }) {
  return (
    <div className="card">
      <h3>{name}</h3>
      <p>Пам'ять: {memory} МБ</p>
      <p>Зум: {zoom}x</p>
      <button>View more</button>
    </div>
  );
}

export default CameraCard;
