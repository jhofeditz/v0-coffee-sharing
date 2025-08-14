# Coffee Sharing App README

*Automatically synced with your [v0.app](https://v0.app) deployments*

[![Deployed on Vercel](https://img.shields.io/badge/Deployed%20on-Vercel-black?style=for-the-badge&logo=vercel)](https://vercel.com/jhofeditzs-projects/v0-coffee-landing-page)
[![Built with v0](https://img.shields.io/badge/Built%20with-v0.app-black?style=for-the-badge)](https://v0.app/chat/projects/ypA0WQglZDi)

## Overview
Coffee is an important part of our day. This app helps track our shared purchases and remind us who is next to pay to keep it fair. This app is just a demo

- The production app is located at https://v0-coffee-sharing.vercel.app
- This app uses a fork of a community provided design: https://v0.app/community/coffee-landing-page-1Vx5VSmFTka

## Steps for local dev build
```
sudo npm i -g vercel # install vercel build tools globally
sudo npm install -g pnpm # install package manager globally
git clone https://github.com/jhofeditz/v0-coffee-sharing # download repo
cd v0-coffee-sharing
pnpm install # install dependencies
pnpm run dev # run dev server on http://localhost:3000/
```

## Deployment
Manage Web Services (including environment variables):
https://vercel.com/jhofeditzs-projects/v0-coffee-landing-page
Manage MongoDB database:
https://cloud.mongodb.com/v2/6889289245e7a1312f5e8e01#/overview


## Relevant documentation
- Vercel Guide: https://vercel.com/docs/getting-started-with-vercel
- MongoDB Atlas Guide: https://www.mongodb.com/docs/atlas/getting-started
- Next.js App Router Docs: https://nextjs.org/docs/app/getting-started
- Server Actions guide: https://medium.com/@elhamrani.omar23/next-js-14-server-actions-with-typescript-mongodb-mongoose-4a11575b987c

## TODO
Many features could still be added to this app
- Unit and Integration testing
- Store recent drinks and shops (though the browser usually takes care of that)
- Scaling: Update purchases individually, better state management, security, caching
- Send invite notifications, verify email address, update notification when involved in a purchase
- Update theme and fields for any type of purchase
- Multi-tenancy: Allow user to create groups and not be able to see other groups without an invite
- Integration with payment services like Venmo or Paypal
- A React Native app would obviously be nice to have

## Changelog

2025-08-11
- Research web templates and existing open source projects to minimize startup costs
- Create project UI using V0 https://v0.app/chat/projects/ypA0WQglZDi
- Deploy project from v0 to free Vercel web services
2025-08-12
- Ensure project runs locally (with internal test data)
- Create MongoDB cluster using free Atlas
- Investigate MongoDB JS client libraries (mongoose for built in data model)
- Add db environment variables for production
2025-08-13
- Determine NextJS data access patterns (server actions for POST, app router API for GET)
- Add Purchase and User collections and models
- Use react-query to handle GET states and refreshing cache
- remove unused mock data and state variables
