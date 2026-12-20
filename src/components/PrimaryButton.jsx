function PrimaryButton({ children, onClick, className = "" }) {
  return (
    <button className={"btn " + className} onClick={onClick}>
      {children}
    </button>
  );
}

export default PrimaryButton;
