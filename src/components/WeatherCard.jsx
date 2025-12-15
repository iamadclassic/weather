export default function WeatherCard({ weather }) {
  return (
    <div style={styles.card}>
      <h2>
        {weather.name}, {weather.country}
      </h2>

      <h1>{Math.round(weather.temp)}°C</h1>

      <p>💨 Wind: {weather.wind} km/h</p>
    </div>
  );
}

const styles = {
 card: {
  background: "rgba(255, 255, 255, 0.25)",
  backdropFilter: "blur(15px)",
  WebkitBackdropFilter: "blur(15px)",
  borderRadius: "20px",
  padding: "30px",
  width: "100%",
  maxWidth: "360px",
  textAlign: "center",
  boxShadow: "0 20px 40px rgba(0,0,0,0.25)",
  color: "#111",

  },
};
