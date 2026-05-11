const Shimmer = () => {
  return (
    <div className="shimmer-container">
      {Array(12).fill("").map((_, i) => (
        <div key={i} className="shimmer-card">
          <div className="shimmer-poster"></div>
          <div className="shimmer-line"></div>
          <div className="shimmer-line short"></div>
        </div>
      ))}
    </div>
  );
};

export default Shimmer;
