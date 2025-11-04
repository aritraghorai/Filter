# Filter Library Multi-Project Angular Workspace

This is an Angular multi-project workspace containing a core filter library and demonstration application showcasing modern Angular development patterns.

## 🏗️ Project Structure

### 📚 Libraries
- **filter-lib** - Core reusable filter component library with comprehensive filtering capabilities

### 🚀 Applications  
- **demo-app** - Demonstration application showcasing the filter library features

## 🚀 Quick Start

### Development Server
```bash
# Run demo application (default)
ng serve demo-app

# Or simply
ng serve
```

### Building Projects
```bash
# Build library (required for demo app)
ng build filter-lib

# Build demo application
ng build demo-app
```

## 🧩 Filter Library Features

The `filter-lib` provides a comprehensive filtering solution:
- ✅ **Multi-type filtering** - Text, Options, and Compare filter types
- 🔍 **Dynamic search** - Real-time search with debouncing for option filters
- 🎨 **Material Design** - Integrated Angular Material components with Azure Blue theme
- 📱 **Responsive design** - Mobile-friendly overlay system with proper positioning
- ⚡ **Angular Signals** - Modern reactive programming with signal-based state management  
- 🛠️ **TypeScript support** - Full type safety with comprehensive interfaces
- 📦 **NgRx SignalStore** - Lightweight state management for filter operations
- 🎯 **Query Parameters** - Automatic sync with URL query parameters
- 🔧 **Extensible architecture** - Clean separation of concerns for easy customization

### Usage Example
```typescript
import { DftFilterComponent, DftFilterItem, DftFilterApplyModel } from 'filter-lib';

@Component({
  imports: [DftFilterComponent],
  template: `
    <dft-filter
      [filters]="filterItems()"
      [queryParam]="true"
      [storeId]="'demo-filters'"
      (onFiltersApplied)="onFiltersApplied($event)">
    </dft-filter>
  `
})
export class MyComponent {
  filterItems = signal<DftFilterItem[]>([
    {
      name: 'search',
      type: 'text',
      label: 'Search Products',
      placeholder: 'Enter search term...'
    },
    {
      name: 'category', 
      type: 'options',
      label: 'Category',
      isDynamicOptions: true,
      getOptions: (filter) => this.getCategoryOptions(filter)
    },
    {
      name: 'price',
      type: 'compare',
      label: 'Price Range',
      compareType: 'range'
    }
  ]);
  
  onFiltersApplied(filters: DftFilterApplyModel[]) {
    console.log('Applied filters:', filters);
    // Handle filter application logic
  }
}
```

## 🎯 Technology Stack

- **Angular 20.x** - Latest version with standalone components
- **TypeScript** - Full type safety
- **Angular Signals** - Modern reactive programming
- **Tailwind CSS v3.4.0** - Utility-first styling
- **NgRx SignalStore** - Lightweight state management
- **Zoneless Architecture** - Improved performance
- **Lazy Loading** - Optimized bundle sizes

## 📦 Available Routes

### Demo Application (demo-app)  
- `/` - Comprehensive filter library demonstration with live examples

## 🛠️ Development Commands

```bash
# Generate new library component
ng generate component component-name --project=filter-lib

# Generate new demo component  
ng generate component component-name --project=demo-app

# Build all projects
ng build filter-lib && ng build demo-app

# Serve demo with library rebuild on changes
ng build filter-lib --watch & ng serve demo-app
```

## 📁 Key Files

### Core Library
- `projects/filter-lib/src/lib/filter/filter.component.ts` - Main DftFilterComponent
- `projects/filter-lib/src/lib/filter/filter.model.ts` - TypeScript interfaces and types
- `projects/filter-lib/src/lib/filter/filter.store.ts` - NgRx SignalStore for state management
- `projects/filter-lib/src/lib/filter/filter.util.ts` - Core utility functions
- `projects/filter-lib/src/lib/filter/text/text.component.ts` - Text filter implementation
- `projects/filter-lib/src/lib/filter/options/options.component.ts` - Options filter with search
- `projects/filter-lib/src/lib/filter/compare/compare.component.ts` - Range/compare filter

### Demo Application
- `projects/demo-app/src/app/demo-filter.component.ts` - Comprehensive demo implementation
- `projects/demo-app/src/app/app.config.ts` - Application configuration with providers

## 🔧 Configuration

The workspace is configured with:
- **Multi-project support** in `angular.json` with library and demo app
- **Tailwind CSS v3.4.0** with Material Design integration  
- **TypeScript path mapping** for seamless library imports
- **Angular Material** with Azure Blue theme and CDK overlay system
- **NGXLogger** for optional debugging (configurable)
- **Zoneless architecture** for optimal performance
- **Build dependencies** ensuring library builds before dependent apps

## 🎯 Filter Types

### Text Filters
- Simple text input with real-time validation
- Configurable placeholder and validation rules
- Automatic trimming and empty value handling

### Options Filters  
- Multi-select with search functionality
- **Static options** - Predefined option arrays
- **Dynamic options** - Observable-based option loading with pagination
- Search with debouncing and "Load More" functionality
- Custom option display with label/value pairs

### Compare Filters
- **Range** - Min/max value inputs for numerical ranges
- **Single** - Single comparison value with operator selection
- Configurable input constraints and validation

## 📝 Implementation Notes

- **Always build the library first**: `ng build filter-lib` before running demo app
- **Library distribution**: Built to `dist/filter-lib` for local consumption
- **Modern Angular features**: Uses `@if`, `@for` control flow, standalone components, and signals
- **Zoneless architecture**: Optimized performance without Zone.js
- **Material Design integration**: Consistent theming with Angular Material components
- **Query parameter sync**: Automatic URL synchronization for sharable filter states

## 🆘 Troubleshooting

If you encounter import errors:
1. **Build the library**: `ng build filter-lib`
2. **Check import paths**: `import { DftFilterComponent } from 'filter-lib'`  
3. **Verify dependencies**: Ensure library is properly referenced in demo app

### Common Issues
- **NGXLogger errors**: Configure LoggerModule in app.config.ts or disable logging
- **Material theme issues**: Ensure proper Material Design CSS imports
- **Filter options not loading**: Check getOptions observable implementation
- **Overlay positioning**: Verify CDK overlay configuration for mobile devices

For more help: `ng help` or visit [Angular CLI Documentation](https://angular.dev/tools/cli)

## 🚀 Key Features Demonstrated

The demo application showcases:
- **Multi-type filtering** with real sample data (products, categories, prices)
- **Dynamic option loading** with search and pagination
- **Query parameter integration** for shareable URLs
- **Responsive Material Design** with proper mobile support  
- **Real-time state management** using NgRx SignalStore
- **Modern Angular patterns** with signals and standalone components
- **Extensible architecture** ready for custom filter implementations

---

*This workspace demonstrates best practices for Angular library development, modern reactive patterns, and clean architecture principles.*
