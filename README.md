# Talent Mobility Platform

## Overview
A mock talent mobility platform that simulates job matching based on user profile inputs. Match scores are displayed for demonstration purposes only. Due to time constraint the design is minimal, leaning the focus more towards the architecture of the system.

## Features
- Profile-based job matching
- Scoring algorithm
- Application tracking
- Mobile Responsive UI
- Unit test ready

## Tech Stack
- Next.js + TypeScript
- TailwindCSS
- MaterialUI

## Matching Logic
Each job posting have a lists of skill qualifications that each give +3 points to the user profile. Additionally, if the user's experience is equal or greater than the required, then they will get an additional +2 points. This will generate a score for each job, making it the basis for job matching. Only jobs that score more than 2 points are posted to remove jobs that the user only qualifies with their experience not with skills.

## Trade-offs
- Used of json file as data source instead of a full on backend API
- Local state instead of DB
- Simple algorithm for clarity
- Unit testing are ommitted due to app scale and time limitations 
- Scale of the app does not require Redux/Zustand so we used state instead

## How to Use
- Enter user profile: name, experience & skills
- Skills are added one by one, press + after typing
- Click apply to submit an application
- Restrictions are put in action to facilitate user error
- Current applications are put in a drawer, accessed by clicking the My Applications tab

## Next Steps
- State Management
- Caching 
- Pagination/Virtualization
- Proper routing
- Backend API/Query
- Auth (JWT)
- Persist applications
- Real ATS integration

# Nextjs 

This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
