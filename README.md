# Coffee Sharing App README

*Automatically synced with your [v0.app](https://v0.app) deployments*

[![Deployed on Vercel](https://img.shields.io/badge/Deployed%20on-Vercel-black?style=for-the-badge&logo=vercel)](https://vercel.com/jhofeditzs-projects/v0-coffee-landing-page)
[![Built with v0](https://img.shields.io/badge/Built%20with-v0.app-black?style=for-the-badge)](https://v0.app/chat/projects/ypA0WQglZDi)


## Overview
Coffee is an important part of our day. This app helps track our shared purchases and remind us who is next to pay to keep it fair. This app is just a demo.  


## Quickstart
- Visit the live app at https://v0-coffee-sharing.vercel.app
- Login as bob@bertramcapital.com with the password "zp0z5"
- More users can be created or deleted from the Manage Friends page


## Steps for local dev build
```
# install latest version of node from https://nodejs.org/en/download
# install vercel build tools globally
sudo npm i -g vercel
# install package manager globally
sudo npm install -g pnpm
# download repo
git clone https://github.com/jhofeditz/v0-coffee-sharing
cd v0-coffee-sharing
# install dependencies
pnpm install
# run dev server on http://localhost:3000/
pnpm run dev 
```


## Deployment
Manage Web Services (including environment variables):  
https://vercel.com/jhofeditzs-projects/v0-coffee-landing-page  
Manage MongoDB database:  
https://cloud.mongodb.com/v2/6889289245e7a1312f5e8e01#/overview  


## Relevant documentation
- This app uses a fork of a community provided design as a theme template: https://v0.app/community/coffee-landing-page-1Vx5VSmFTka
- Vercel Guide: https://vercel.com/docs/getting-started-with-vercel
- MongoDB Atlas Guide: https://www.mongodb.com/docs/atlas/getting-started
- Next.js App Router Docs: https://nextjs.org/docs/app/getting-started
- Server Actions guide: https://medium.com/@elhamrani.omar23/next-js-14-server-actions-with-typescript-mongodb-mongoose-4a11575b987c
- React useActionState for form management: https://medium.com/zestgeek/understanding-the-useactionstate-hook-in-react-real-life-examples-f1d2350d4932


## TODO
Many features could still be added to this app
- Unit and Integration testing
- Store recent drinks and shops (though the browser usually takes care of that)
- Update logic to track purchases since user was added so that new users are not penalized
- Scaling: Update purchases individually, better state management, security, caching, split code into folders/files for maintainability
- Send invite notifications, verify email address, update notification when involved in a purchase
- Update theme and fields for any type of purchase
- Multi-tenancy: Allow user to create groups and not be able to see other groups without an invite
- Integration with payment services like Venmo or Paypal
- A React Native app would obviously be nice to have


## Changelog

#### 2025-08-11
- Research web templates and existing open source projects to minimize startup costs
- Create project UI using V0 https://v0.app/chat/projects/ypA0WQglZDi
- Deploy project from v0 to free Vercel web services
#### 2025-08-12
- Ensure project runs locally (with internal test data)
- Create MongoDB cluster using free Atlas with open network security
- Investigate MongoDB JS client libraries (mongoose for built in data model)
- Add db environment variables for production
#### 2025-08-13
- Determine NextJS data access patterns (server actions for POST, app router API for GET)
- Add Purchase and User collections and models
- Use react-query to handle GET states and refreshing cache
- remove unused mock data and state variables
