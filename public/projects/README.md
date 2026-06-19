# Project Screenshots

Drop your project screenshots/dashboard images here, then reference them in
`src/utils/data.js` under each project's `image` field, e.g.:

```js
image: '/projects/algomates.png'
```

## Recommended specs
- Aspect ratio: roughly 4:3 or 16:10 (landscape)
- Format: PNG or JPG
- Size: under 500KB each (compress before adding)

## Adding a brand-new project
Open `src/utils/data.js` and add a new object to the `projects` array:

```js
{
  name: 'Your Project Name',
  featured: false,
  emoji: '🚀',
  image: '/projects/your-image.png',
  desc: 'One or two sentence description.',
  tags: ['Tech1', 'Tech2', 'Tech3'],
  liveUrl: 'https://yourproject.com',
  githubUrl: 'https://github.com/Shobhit1805/your-repo',
}
```

That's it — the Projects section automatically renders every project in the array,
in a responsive 2-column grid (1 column on mobile). No component code changes needed.

If `image` is missing or fails to load, the card automatically falls back to
showing the `emoji` instead, so you can add projects before the screenshot is ready.
