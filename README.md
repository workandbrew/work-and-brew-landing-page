# Work & Brew ☕️ - Landing Page
Work & Brew is a discovery platform designed to help New Yorkers find cafés that are actually verified by real trusted natives for getting work done.

#### This repository contains the landing page and signup infrastructure for the Work & Brew waitlist — the first step toward building a curated workspace café platform starting in New York City.

The goal of this project is simple: validate demand, gather early users, and begin building a product that helps remote workers spend less time searching and more time getting work done.

## The Problem
Remote work has turned cafés into informal offices across NYC. But finding a café that actually works for productivity can be surprisingly difficult.

### Common problems include:
- Overcrowded seating
- Unreliable WiFi
- Lack of outlets
- Loud environments
- Unclear laptop policies

Most people discover good work cafés through trial and error or word of mouth.

Work & Brew aims to make that discovery process easier.

## The Idea
Work & Brew will be a curated platform where users can discover cafés optimized for working remotely. Instead of random reviews, cafés will be evaluated using a Work & Brew scoring system that considers multiple factors that are MUST haves for WFM workers, nomads and students coming in to get work done.

The long-term goal is to build a platform where remote workers can quickly find their next reliable workspace café.

### What This Repository Contains
This repository powers the Work & Brew landing page, which serves as the first public entry point for the project.

### The landing page allows visitors to:
- Join the Work & Brew waitlist
- Stay informed about the upcoming app launch
- Follow the early development of the platform

## Product Thinking*
This landing page is intentionally simple. Its purpose is to answer a few important questions before building the full product:
1. Do remote workers actually want a curated WFH café platform?
2. How many visitors convert to waitlist signups?
3. Where do users experience friction in the signup flow?

*To measure this, the project includes event instrumentation using Google Analytics 4.

### Tracked events include:
page_view
form_start
waitlist_signup_submit_attempt
waitlist_signup_missing_captcha
waitlist_signup_error
waitlist_signup_success

These events allow the project to measure user engagement, friction, and conversion behavior from the very first visitors.

## Tech Stack
### Frontend
React (Vite)
Tailwind CSS
Google reCAPTCHA

### Backend
Node.js
Express
Infrastructure
Brevo (email waitlist management)
Google Analytics 4 (event tracking)

### Deployment
Vercel (frontend)
Render (backend API)

### Security & Privacy
Sensitive credentials are stored securely using environment variables and are not committed to the repository.

Examples include:
Brevo API keys
reCAPTCHA secret keys

### Roadmap
This landing page represents the first step for Work & Brew.

### Future development will focus on:
- Building the full café discovery platform (website then app)
- Creating a curated database of work-friendly cafés in NYC
- Expanding the platform to additional cities
- Introducing user-generated workspace reviews

### Founder Note
I started building Work & Brew after being inspired by a local cafe owner right in the heart of Fort Greene, Brooklyn. Noticing a significant gap in the market for an app that helps provide WFM locations with all the needed required factors taken into consideration, as a nomad new york native, herself. Work & Brew has come from the lively neighborhood of Fort Greene and has since expanded across all of New York City thanks to the help of my team of 9 with over 500 hours logged already and counting. This is just the beginning of our app. Some cafés look perfect online but have no outlets. Others have great seating but unreliable WiFi. Some are recommended from unreliable strangers that either result in inaccurate, biased or outdated information. After enough trial and error, it became clear there was room for a better discovery tool.

*This landing page is the first step toward testing that idea.*

*Like most early stage projects, Work & Brew is still an experiment. The goal right now is to learn quickly, build thoughtfully, and hopefully create something genuinely useful for people who work remotely.*

Denisse Medina Flores<br>
**Founder, Work & Brew**

Contributing
This project is currently under active development.
Feedback and suggestions are welcome.

License
MIT License
