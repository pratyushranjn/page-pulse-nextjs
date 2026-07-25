# Page Pulse

Page Pulse is a web application that audits a website URL and returns basic SEO and page information.

## GitHub Repository

https://github.com/pratyushranjn/page-pulse-nextjs

## Live Demo

- https://page-pulse-nextjs.vercel.app

## Preview

![Page Pulse Preview](./public/preview.png)

---

## Setup

1. Clone the repository

```bash
git clone https://github.com/pratyushranjn/page-pulse-nextjs.git
cd page-pulse-nextjs
```

2. Install dependencies

```bash
npm install
```

3. Run the project

```bash
npm run dev
```

Open `http://localhost:3000` in your browser.

---

## API Contract

### Endpoint

```
POST /api/audit
```

### Request

```json
{
  "url": "https://example.com"
}
```

### Success Response

```json
{
  "status": 200,
  "responseTime": 350,
  "title": "Example Domain",
  "metaDescription": "Example website",
  "h1Count": 1,
  "missingAltImages": 2,
  "wordCount": 845
}
```

### Error Response

```json
{
  "error": "Invalid URL"
}
```

---

## Design Decisions

### 1. Next.js

Used Next.js so the frontend and backend are in a single project, making development and deployment simple.

### 2. Axios + Cheerio

Used Axios to fetch website content and Cheerio to parse the HTML and extract the required information efficiently.

### 3. Error Handling

Added validation and proper error handling for invalid URLs, unreachable websites, and non-HTML responses so the server never crashes.

---

## Testing

The project includes unit tests for the website analyzer.

### Covered Scenarios

- ✅ Successfully analyzes a valid HTML page.
- ✅ Rejects invalid URLs.
- ✅ Rejects non-HTML responses.

Run the tests with:

```bash
npm test
```

---

## AI Usage

I used ChatGPT to help design the UI and to understand how to fetch and parse website data. Through that process, I learned about **Cheerio**, which is useful for server-side HTML parsing. Previously, I was more familiar with using Linux command-line tools for similar tasks, so this project helped me learn a new approach in a Node.js application. I reviewed, understood, and adapted the implementation before using it in the project.