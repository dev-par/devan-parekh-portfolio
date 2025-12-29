import { useQuery } from "@tanstack/react-query";

interface WeatherData {
  temperature: number;
  condition: string;
}

const CACHE_KEY = "weather_gainesville_fl";
const CACHE_DURATION = 30 * 60 * 1000;

const fetchWeather = async (): Promise<WeatherData> => {
  // Check cache first
  const cached = localStorage.getItem(CACHE_KEY);
  if (cached) {
    const { data, timestamp } = JSON.parse(cached);
    if (Date.now() - timestamp < CACHE_DURATION) {
      return data;
    }
  }

  try {
    // Using wttr.in API - simple, no API key required
    const response = await fetch(
      "https://wttr.in/Gainesville,FL?format=j1",
      {
        headers: {
          "User-Agent": "Mozilla/5.0",
        },
      }
    );

    if (!response.ok) {
      throw new Error("Weather API failed");
    }

    const data = await response.json();
    
    // Handle different possible response structures
    const current = data.current_condition?.[0] || data.current_condition;
    
    if (!current) {
      throw new Error("Invalid weather data");
    }

    const tempF = parseInt(current.temp_F || current.tempF || "0");
    const condition = current.weatherDesc?.[0]?.value || 
                     current.weatherDesc?.value || 
                     current.condition || 
                     "clear";
    
    const weatherData: WeatherData = {
      temperature: Math.round(tempF),
      condition: condition.toLowerCase(),
    };

    // Cache the result
    localStorage.setItem(
      CACHE_KEY,
      JSON.stringify({
        data: weatherData,
        timestamp: Date.now(),
      })
    );

    return weatherData;
  } catch (error) {
    // If we have cached data, use it even if expired
    if (cached) {
      try {
        const { data } = JSON.parse(cached);
        return data;
      } catch {
        // Ignore parse errors
      }
    }
    throw error;
  }
};

export const useWeather = () => {
  return useQuery<WeatherData, Error>({
    queryKey: ["weather", "gainesville-fl"],
    queryFn: fetchWeather,
    staleTime: CACHE_DURATION,
    gcTime: CACHE_DURATION * 2, // Keep in cache for 1 hour
    retry: 1,
    refetchOnWindowFocus: false,
  });
};

