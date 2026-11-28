# Crumb & Co. Bakery Website

Built with [Astro](https://astro.build).

## Run it
```sh
npm install      # first time only
npm run dev      # http://localhost:4321
npm run build    # production build → dist/
npm run preview  # preview the build
```

## Where to edit
- `src/data/site.ts`: name, pickup area, order cutoff, pickup times, payment methods, social links, Formspree ID, home-kitchen notice
- `src/data/menu.ts`: menu items, bundle prices, weekly flavors, sold-out status, allergens
- `src/data/faq.ts`: FAQ questions and answers
- `src/assets/gallery/`: drop photos here (filename becomes the alt text)
- `src/components/`: page sections
- `src/styles/global.css`: styles; brand colors and fonts are CSS variables at the top
- `legacy/`: the original plain-HTML version, kept for reference (safe to delete)

## TODO
- [ ] Real bakery name, copy, photos
- [ ] Connect the order form (add Formspree ID in `src/data/site.ts`, or switch to Netlify Forms)
- [ ] Real prices, payment handles, pickup times
- [ ] Check state cottage food law wording
- [ ] Deploy to Netlify (connect this GitHub repo) + optional custom domain
