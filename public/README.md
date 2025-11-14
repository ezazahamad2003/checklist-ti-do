# Public Assets

This folder contains static assets like images that can be referenced in your application.

## Usage

### Adding Images

1. Place your image files in this folder:
   ```
   public/
   ├── logo.png
   ├── avatar.jpg
   └── diagram.svg
   ```

2. Reference them in your code:
   ```typescript
   <img src="/logo.png" alt="Logo" />
   ```

3. Or in Next.js Image component:
   ```typescript
   import Image from 'next/image';
   
   <Image src="/logo.png" alt="Logo" width={200} height={200} />
   ```

### File Types

Supported file types include:
- Images: `.png`, `.jpg`, `.jpeg`, `.gif`, `.svg`, `.webp`
- Documents: `.pdf`
- Other: any static file you want to serve

### Best Practices

- Use descriptive filenames (e.g., `evals-diagram.png` instead of `img1.png`)
- Optimize images before adding them (compress, resize appropriately)
- Use web-friendly formats (WebP for photos, SVG for icons/logos when possible)
- Keep file sizes reasonable for web performance

### Example in Articles

You can reference images in your articles:

```typescript
// In lib/articles.ts
content: `
# My Article

Here's a helpful diagram:

![Evaluation Framework](/evals-diagram.png)

More content here...
`
```

**Note:** All files in this folder are publicly accessible at the root URL path.
