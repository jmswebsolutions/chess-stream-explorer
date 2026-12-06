# Changelog

All notable changes to Chess Stream Explorer will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Added
- Comprehensive accessibility improvements across all components
- Error handling for localStorage operations in all stores
- Error handling for localStorage in all hooks
- Axios interceptors for better API error handling and logging
- Code splitting and manual chunk optimization for better performance
- Terser minification optimizations for production builds
- Strict TypeScript checks across all configurations
- Environment variable documentation (.env.example)
- MIT License file
- Git attributes for consistent line endings
- EditorConfig for consistent editor settings
- Vitest configuration file
- Contributing guidelines
- Prettier configuration in JSON format
- Node.js version specification (.nvmrc)
- Package.json metadata (description, author, license)
- React StrictMode enabled
- Additional ESLint quality rules
- Check script for comprehensive quality validation
- TypeScript path aliases for cleaner imports
- Custom scrollbar styling and smooth scrolling
- Reduced motion support for accessibility
- High contrast mode support
- Test setup with localStorage and matchMedia mocks
- Error handling tests for export functions
- Error handling tests for favoritesStore
- Input validation in recommendationsStore
- Persistence for comparisonStore with error handling

### Changed
- Optimized build configuration with code splitting
- Enhanced TypeScript configuration with strict mode
- Improved test setup with better mocks
- Updated README with additional development scripts documentation

### Fixed
- Fixed ARIA numeric attribute types in PersonalStats component
- Improved error handling across the application
