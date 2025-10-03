# Asset Organization

This project follows an organized asset structure for better maintainability and clarity.

## Folder Structure

```
public/
├── assets/
│   ├── heritage/          # Heritage site images for sliders
│   │   ├── agra-fort.jpg
│   │   ├── ajanta-caves.jpg
│   │   ├── elephanta-caves.jpg
│   │   ├── ellora-caves.jpg
│   │   ├── fatehpur-sikri.jpg
│   │   └── sun-temple.jpg
│   ├── cities/            # City and monument images
│   │   ├── redfort.jpg
│   │   ├── swaminarayan.jpg
│   │   ├── tajmahal.jpg
│   │   └── varanasi.jpg
│   └── logos/             # Brand and logo assets
│       ├── logo.png
│       └── white-logo.png
├── favicon.ico
├── placeholder.svg
└── robots.txt
```

## Usage

When referencing images in components, use the organized paths:

### Heritage Images
```tsx
// For heritage slider
image: "/assets/heritage/agra-fort.jpg"
```

### City Images
```tsx
// For city cards and components
url: "/assets/cities/tajmahal.jpg"
```

### Logo Images
```tsx
// For navigation and footer
src="/assets/logos/logo.png"
src="/assets/logos/white-logo.png"
```

## Benefits

1. **Better Organization**: Assets are categorized by their purpose
2. **Easier Maintenance**: Easy to locate and update specific image types
3. **Clean URLs**: Kebab-case naming for better web standards
4. **Scalability**: Easy to add new categories as the project grows
5. **SEO Friendly**: Descriptive file names and paths

## Component Updates

The following components have been updated to use the new asset paths:
- `HeritageSlider.tsx` - Heritage site images
- `Navigation.tsx` - Logo image
- `Footer.tsx` - White logo image  
- `Cities.tsx` - City monument images