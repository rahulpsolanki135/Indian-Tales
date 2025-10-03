# UI/UX Redesign Guidelines for States and Festivals Pages

## Overview
Update the States and Festivals pages to match the modern, interactive design pattern used in the AR/VR and Heritage pages.

## Design Changes Required

### 1. Hero Section
**Current**: Basic header with text and filters
**Needed**: Modern hero section with:
- Badge indicator at top (e.g., "States & Union Territories")
- Large heading with primary color accent
- Descriptive subtitle
- Call-to-action buttons
- Stats cards showing key metrics

**Example Structure**:
```tsx
<div className="pt-20 pb-12 px-4">
  <div className="container mx-auto text-center">
    <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium mb-6">
      <Icon className="w-4 h-4" />
      Category Name
    </div>
    <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-6">
      Main Title
      <span className="text-primary block">Accent Line</span>
    </h1>
    <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-8">
      Description text
    </p>
    <div className="flex flex-col sm:flex-row gap-4 justify-center">
      <Button size="lg" className="bg-primary hover:bg-primary/90">
        Primary Action
      </Button>
      <Button size="lg" variant="outline">
        Secondary Action
      </Button>
    </div>
  </div>
</div>
```

### 2. Interactive Cards
**Changes Needed**:
- Add hover effects with scale transformations
- Include shadow effects on hover
- Add interactive elements (Share, Bookmark, View)
- Use consistent color scheme from theme
- Add smooth transitions (duration-300)

**Card Pattern**:
```tsx
<Card className="hover:shadow-lg hover:scale-105 transition-all duration-300 cursor-pointer group">
  <CardContent className="p-6">
    {/* Card content with interactive elements */}
    <Button variant="ghost" className="opacity-0 group-hover:opacity-100 transition-opacity">
      Learn More <ExternalLink className="w-3 h-3 ml-1" />
    </Button>
  </CardContent>
</Card>
```

### 3. Toast Notifications
**Add**: Interactive toast notifications using `useToast` hook
- Success messages
- Info messages
- Interactive confirmations

### 4. Modern Filters Section
**Update**:
- Cleaner layout with flex containers
- Consistent spacing
- Modern input styling
- Clear visual hierarchy

### 5. Features/Stats Grid
**Add**: Feature showcase section with:
- Icon-based cards
- Hover animations
- Interactive tooltips
- Consistent grid layout

## Color Scheme
Use shadcn/ui theme colors:
- `bg-primary` - Primary actions
- `bg-background` - Main background
- `bg-card` - Card backgrounds
- `text-foreground` - Main text
- `text-muted-foreground` - Secondary text
- `border` - Borders

## Animation Guidelines
1. **Hover Effects**:
   - `hover:scale-105` - Slight scale on cards
   - `hover:shadow-lg` - Enhanced shadow
   - `transition-all duration-300` - Smooth transitions

2. **Interactions**:
   - `group-hover` classes for child element animations
   - `opacity-0 group-hover:opacity-100` for reveal effects

3. **Loading States**:
   - Use skeleton components for loading
   - Smooth fade-in animations

## Icon Usage
- Use lucide-react icons consistently
- Size: `w-4 h-4` for small, `w-5 h-5` for medium, `w-8 h-8` for large
- Add consistent spacing with icons

## Button Styles
1. **Primary**: `className="bg-primary hover:bg-primary/90"`
2. **Outline**: `variant="outline"`
3. **Ghost**: `variant="ghost"`
4. **Sizes**: Use `size="lg"` for hero CTAs, `size="sm"` for secondary actions

## Responsive Design
- Use container: `container mx-auto`
- Grid: `grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3`
- Padding: `px-4` for mobile, automatic on container
- Text: `text-xl md:text-2xl lg:text-3xl` for responsive typography

## Implementation Priority
1. ✅ Update hero sections (highest impact)
2. ✅ Add interactive card effects
3. ✅ Implement toast notifications
4. ✅ Modernize filters section
5. ✅ Add feature showcase sections

## Files to Update
- `src/pages/States.tsx` - 1030 lines
- `src/pages/Festivals.tsx` - 1564 lines

## Notes
- Both files use similar dark theme currently
- Need to migrate to shadcn/ui theme system
- Add useToast hook for interactive feedback
- Maintain existing functionality while improving UX
- Test responsive behavior on all breakpoints
