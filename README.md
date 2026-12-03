# Shekhar Nayak, portfolio

React (Create React App) site. Content lives in `src/data.js`: profile links, projects, skills and milestones. Edit that file to update the site.

```
npm install
npm start        # dev server
npm run build    # production build for Netlify
```

The hero map is a canvas in `src/components/Hero.js`. It places every project and skill from `data.js` on a 2D map and ranks the nearest ones to the pointer.

`react-tsparticles`, `tsparticles` and `tsparticles-slim` are no longer used. Remove them with `npm uninstall react-tsparticles tsparticles tsparticles-slim`.
