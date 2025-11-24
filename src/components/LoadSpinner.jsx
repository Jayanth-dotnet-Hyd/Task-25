import React from "react";

function LoadSpinner() {
  return (
    <div style={{ textAlign: "center", marginTop: "20px" }}>
      <h3>Loading...</h3>
      <div className="spinner" style={{
        width: "40px",
        height: "40px",
        border: "4px solid #ccc",
        borderTop: "4px solid blue",
        borderRadius: "50%",
        animation: "spin 1s linear infinite",
        margin: "0 auto"
      }}></div>

      <style>
        {`
          @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
          }
        `}
      </style>
    </div>
  );
}

export default LoadSpinner;
