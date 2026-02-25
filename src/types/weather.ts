export interface WeatherCondition {
  id: number;
  main: string;
  description: string;
  icon: string;
}

export interface WeatherCurrent {
  dt: number;
  sunrise: number;
  sunset: number;
  temp: number;
  feels_like: number;
  humidity: number;
  wind_speed: number;
  weather: WeatherCondition[];
}

export interface WeatherDaily {
  dt: number;
  sunrise: number;
  sunset: number;
  temp: {
    min: number;
    max: number;
    day: number;
  };
  weather: WeatherCondition[];
  pop: number;
  summary?: string;
}

export interface WeatherAlert {
  sender_name: string;
  event: string;
  start: number;
  end: number;
  description: string;
}

export interface WeatherData {
  lat: number;
  lon: number;
  current: WeatherCurrent;
  daily: WeatherDaily[];
  alerts?: WeatherAlert[];
}
