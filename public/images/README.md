# Images Directory

This directory is for storing your custom images. You can replace the placeholder images used in the website with your own professional images.

## Recommended Image Sizes:

- **Hero Background**: 1920x1080px
- **Product Images**: 600x600px (square)
- **Blog Images**: 800x500px
- **Feature Images**: 400x300px
- **Manufacturing Images**: 800x600px
- **Brand Logos**: 200x200px (square, transparent background preferred)

## Image Sources Currently Used:

The website currently uses placeholder images from Unsplash. To replace them:

1. Add your images to this `public/images/` folder
2. Update the image paths in the component files:
   - `src/components/Hero.jsx`
   - `src/components/FeaturedProducts.jsx`
   - `src/components/Features.jsx`
   - `src/components/Manufacturing.jsx`
   - `src/components/Blog.jsx`
   - `src/components/TrustedBrands.jsx`

## Example:

Replace:
```jsx
src="https://images.unsplash.com/photo-..."
```

With:
```jsx
src="/images/your-image.jpg"
```
