import { useState, useEffect } from "react";
import WeatherCard from "./components/WeatherCard";

export default function App() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [timezone, setTimezone] = useState("");
  const [cityTime, setCityTime] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // 🔄 Update city time every second
  useEffect(() => {
    if (!timezone) return;

    const updateTime = () => {
      const time = new Date().toLocaleTimeString("en-US", {
        timeZone: timezone,
      });
      setCityTime(time);
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, [timezone]);

  const fetchWeather = async () => {
    if (!city) return;

    try {
      setLoading(true);
      setError("");
      setWeather(null);

      // 🌍 Geocoding
      const geoRes = await fetch(
        `https://geocoding-api.open-meteo.com/v1/search?name=${city}`
      );
      const geoData = await geoRes.json();

      if (!geoData.results) throw new Error("City not found");

      const { latitude, longitude, name, country } = geoData.results[0];

      // ☁️ Weather + timezone
      const weatherRes = await fetch(
        `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true&timezone=auto`
      );
      const weatherData = await weatherRes.json();

      setTimezone(weatherData.timezone);

      setWeather({
        name,
        country,
        temp: weatherData.current_weather.temperature,
        wind: weatherData.current_weather.windspeed,
      });
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const isHot = weather && weather.temp > 25;

  return (
    <div
      style={{
        ...styles.container,
        background: isHot
          ? "linear-gradient(to right, #f12711, #f5af19)"
          : "linear-gradient(to right, #74ebd5, #acb6e5)",
      }}
    >
      <h1 style={styles.title}>🌦 Weather App</h1>

      {weather && cityTime && (
        <p style={styles.time}>
          🕒 {cityTime} — {weather.name}, {weather.country}
        </p>
      )}

      <div style={styles.searchBox}>
        <input
          style={styles.input}
          placeholder="Enter city"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && fetchWeather()}
        />
        <button style={styles.button} onClick={fetchWeather}>
          Search
        </button>
      </div>

      {loading && <p>Loading...</p>}
      {error && <p style={styles.error}>{error}</p>}
      {weather && <WeatherCard weather={weather} />}
    </div>
  );
}

const styles = {
  container: {
    minHeight: "100vh",
    width: "100%",              // 🔒
    overflowX: "hidden",        // 🔒
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    padding: "20px",
    transition: "0.4s",
  },

  title: {
    fontSize: "clamp(24px, 6vw, 38px)",
    marginBottom: "10px",
    textAlign: "center",
  },

  time: {
    marginBottom: "16px",
    fontSize: "16px",
    textAlign: "center",
  },

  searchBox: {
    width: "100%",
    maxWidth: "400px",
    display: "flex",
    flexDirection: "column",
    gap: "12px",
  },

  input: {
    width: "100%",
    padding: "14px",
    fontSize: "16px",
    borderRadius: "10px",
    border: "none",
    outline: "none",
  },

  button: {
    padding: "14px",
    fontSize: "16px",
    borderRadius: "10px",
    border: "none",
    background: "#111",
    color: "white",
    cursor: "pointer",
  },

  error: {
    color: "red",
    marginTop: "10px",
  },
};
