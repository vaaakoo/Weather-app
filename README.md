# Professional Weather Dashboard

A production-ready, premium weather dashboard built with Next.js 15 App Router, TypeScript, Tailwind CSS, and shadcn/ui. 

## Features

- **Modern Glassmorphism UI**: Premium design inspired by top-tier applications with backdrop blurs, gradients, and subtle animations using Framer Motion.
- **Real-time Weather Data**: Integrated with Open-Meteo API for accurate, global weather forecasting.
- **Dynamic Search**: Instantly search for locations worldwide with a beautiful autocomplete command menu.
- **Comprehensive Metrics**: View current temperature, feels like, humidity, wind speed, and precipitation.
- **Hourly & Daily Forecasts**: Explore the upcoming weather with interactive horizontal scroll and 7-day forecast cards.
- **Unit Conversions**: Seamlessly switch between Celsius/Metric and Fahrenheit/Imperial units.
- **Responsive Architecture**: Fully optimized layout for mobile, tablet, and desktop viewports.
- **Optimized Performance**: Built with React Query for efficient data fetching, caching, and state management.

## Tech Stack

- **Framework**: Next.js 15 App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4, shadcn/ui
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Data Fetching**: React Query (@tanstack/react-query)
- **State Management**: Zustand
- **Date Formatting**: date-fns

## Getting Started

### Prerequisites

- Node.js 18.x or later
- npm, yarn, or pnpm

### Installation

1. Clone the repository and install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser to see the application.

## API Setup

This project uses the free [Open-Meteo API](https://open-meteo.com/). No API key or environment variables are required to run this project locally!

## Deployment

This application is ready to be deployed to Vercel.

1. Push your code to a GitHub repository.
2. Go to [Vercel](https://vercel.com/) and import the project.
3. Vercel will automatically detect the Next.js framework and configure the build settings.
4. Click **Deploy**.

## Performance Optimizations

- **Server and Client Components**: Strategically divided to ensure maximum rendering efficiency.
- **Query Caching**: React Query caches weather requests for 5 minutes, reducing redundant API calls and increasing responsiveness.
- **Debounced Search**: The search input is debounced by 300ms to prevent rapid-fire requests to the Geocoding API.
- **SEO & Accessibility**: Fully semantic HTML structure and built-in Next.js metadata.

## License

This project is licensed under the MIT License.
