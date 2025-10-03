import React from "react";

const ErrorComponent = ({ title, message, onRetry }) => {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        minHeight: "200px",
        padding: "20px",
        border: "1px solid #f44336",
        borderRadius: "10px",
        backgroundColor: "#ffe6e6",
        color: "#b71c1c",
        textAlign: "center",
        maxWidth: "400px",
        margin: "20px auto",
      }}
    >
      <div style={{ fontSize: "40px", marginBottom: "10px" }}>⚠️</div>
      <h2 style={{ margin: "0 0 10px 0" }}>{title || "Something went wrong"}</h2>
      <p style={{ margin: "0 0 15px 0" }}>
        {message || "We couldn’t load the data. Please try again later."}
      </p>
      {onRetry && (
        <button
          onClick={onRetry}
          style={{
            padding: "10px 20px",
            border: "none",
            borderRadius: "5px",
            backgroundColor: "#f44336",
            color: "white",
            cursor: "pointer",
          }}
        >
          Retry
        </button>
      )}
    </div>
  );
};

export default ErrorComponent;
