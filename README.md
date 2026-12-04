# domenkoder.com

My personal portfolio website — built with Astro and Tailwind CSS.

## Stack

- [Astro](https://astro.build) — static site generator
- [Tailwind CSS](https://tailwindcss.com) — utility-first styling
- [Cloudflare Workers](https://workers.cloudflare.com) — hosting and deployment

## Pages

| Route        | Description               |
| ------------ | ------------------------- |
| `/`          | Landing page              |
| `/portfolio` | Projects showcase         |
| `/skills`    | Technical and soft skills |
| `/about`     | About me                  |
| `/404`       | Custom 404 page           |

## Deployment

The site is built as a static Astro site and served by a Cloudflare Worker from the generated `dist/` directory.
