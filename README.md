# Performance Task No. 2: Searchable Projects Page (Military Command Center)

**Name:** Christian G. Babatuan
**Course / Section:** BSIT-3, Section 2
**Subject:** Domain Course 6 (Next.js), Week 3, Lab 3 (Midterm)

## Run the project

```bash
npm install
npm run dev
```

Open http://localhost:3000/projects

## Answers

**1. Which of your files are Client Components, and why?**
`components/project-search.tsx` and `app/projects/[slug]/favorite-button.tsx` use state and respond to typing or clicking, which only works in the browser. `app/projects/[slug]/error.tsx` is also a Client Component because Next.js requires error boundaries to be one.

**2. Why is your `/projects` page not a Client Component?**
It only reads the project data and renders the page, with no state or event handlers. The interactive part is inside `ProjectSearch`, so the page can stay on the server.

**3. How does the list get from the server page to the search box?**
The server page imports `projects` and passes it to `ProjectSearch` as a prop. It is plain data (no functions), so it can be sent to the Client Component.

## Screenshots

![Projects page with search](screenshots/1-projects-search.png)

![Project page with Favorite button](screenshots/2-project-favorite.png)
