
# YSSE Task 13 – Certificate Verification System & AI News Hub

## Project Overview

A responsive frontend application developed for the YSSE Main Portal using React.js and Tailwind CSS. The project provides dynamic certificate verification and an AI News Hub with reusable components.

## Developed By

- Name: Choity Dhar
- Department: IT Department
- Wing: Web Development & CMS Wing
- Organization: YSSE
- Assignment: Week 13

## Live Website

https://ysse-task-13-certificate-news-hub.vercel.app

## GitHub Repository

https://github.com/choitydhar143/ysse-task-13-certificate-news-hub

## Implemented Features

### Certificate Verification System

- Certificate ID search
- Dynamic certificate information
- Verified, Revoked, Expired and Not Found statuses
- Reusable status badges
- Empty input validation
- Reset functionality
- Enter key search support
- Responsive verification result cards

### AI News Hub

- Six dynamically rendered news cards
- Reusable NewsCard component
- News thumbnails, titles and descriptions
- Category badges
- Published dates and publisher information
- News title search
- Category-based filtering
- Read More functionality
- Responsive grid layout and hover effects

## Technologies Used

- React.js
- Tailwind CSS
- JavaScript
- React Hooks (useState and useMemo)
- Vite
- Git and GitHub
- Vercel

## Demo Certificate IDs

| Certificate ID | Expected Status |
| --- | --- |
| YSSE-2026-001 | Verified |
| YSSE-2026-002 | Revoked |
| YSSE-2026-003 | Expired |
| YSSE-999 | Not Found |

## Installation and Setup

Clone the repository:

```bash
git clone https://github.com/choitydhar143/ysse-task-13-certificate-news-hub.git
```

Navigate to the project directory:

```bash
cd ysse-task-13-certificate-news-hub
```

Install dependencies:

```bash
npm install
```

Run the development server:

```bash
npm run dev
```

## Testing

```bash
npm test
```

All six automated tests passed successfully.

## Production Build

```bash
npm run build
```

The production build was completed successfully and deployed using Vercel.

## Screenshots

### Certificate Search Page

![Certificate Search](screenshots/01-certificate-search.png)

### Verified Result

![Verified](screenshots/02-verified-result.png)

### Revoked Result

![Revoked](screenshots/03-revoked-result.png)

### Expired Result

![Expired](screenshots/04-expired-result.png)

### Not Found Result

![Not Found](screenshots/05-not-found-result.png)

### AI News Hub

![AI News Hub](screenshots/06-ai-news-hub.png)

## Disclaimer

This project is developed for educational and demonstration purposes. It uses fictional sample certificate data and news articles. It is not connected to YSSE's official certificate database.
