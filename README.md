
# City Weather - COMP3123 Lab Test 2 Practice

A simple React weather application that allows users to search for weather information by city.

## Features

- Search by city name
- Temperature in Celsius
- Weather conditions and icons
- Feels-like temperature
- Humidity and wind speed
- Pressure and cloud coverage
- Minimum and maximum temperature
- Error handling

## Technologies Used

- ReactJS
- JavaScript
- CSS
- Vite
- RxJS
- OpenWeatherMap API

## Setup

1. Run `npm install`.
2. Create a `.env` file.
3. Add `VITE_WEATHER_API_KEY=your_key_here`.
4. Run `npm run dev`.

## API

The application uses the OpenWeatherMap Current Weather API.

https://api.openweathermap.org/data/2.5/weather

## Screenshots

### Toronto Weather - Sample Data

![Toronto Weather](screenshots/toronto.png)

### API Error Handling

![API Error](screenshots/api-error.png)

### Postman Testing

![Postman Response](screenshots/postman.png)

## Notes

The API currently returns a 401 unauthorized error.
The application uses the provided Toronto sample JSON
when no API key is configured. Live weather retrieval
has not been verified.

This is an AI-assisted practice project.
