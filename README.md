# City Weather - COMP3123 Lab Test 2 Practice

A small React application for checking current weather by city. It shows temperature, feels-like temperature, weather conditions, humidity, wind, pressure, cloud cover and daily minimum and maximum temperature from the API response.

## Setup

1. Install Node.js (20.19+ or 22.12+).
2. Run `npm install` in the project folder.
3. Create `.env` in the project folder and add `VITE_WEATHER_API_KEY=your_key_here` using your own OpenWeatherMap API key.
4. Run `npm run dev` and open the local address shown by Vite.

Without a key, the app uses the provided Toronto JSON sample only. This is historical example data, not a live response. Other cities require a valid key. Weather icons also require an internet connection.

## API

OpenWeatherMap Current Weather API:

`https://api.openweathermap.org/data/2.5/weather?q=Toronto&appid=YOUR_KEY`

The response uses Kelvin by default. The app subtracts 273.15 and rounds to display Celsius. It uses React state and effects, a WeatherCard component with props, fetch, and an RxJS observable for the request.

## Screenshots

Add your own screenshots after running the app:

- `screenshots/toronto.png` - initial city weather.
- `screenshots/windsor.png` - a successful search for Windsor with a valid API key.
- `screenshots/error.png` - invalid city search (for example, NotARealCity987).
- `screenshots/postman.png` - a successful API request in Postman with the key hidden.

Once the files exist, add the following Markdown image links (remove the code fences):

```markdown
![Toronto weather](screenshots/toronto.png)
![Windsor search](screenshots/windsor.png)
![Invalid city](screenshots/error.png)
![Postman response](screenshots/postman.png)
```

## Notes

This is an AI-assisted practice example. Review and adapt it yourself and follow the course rules on permitted assistance. No forecast or hosting is included. The API key is excluded from Git, but Vite exposes client-side environment variables in the browser bundle. Use a restricted or disposable key for practice and never treat it as a secret in a deployed client-side app.
