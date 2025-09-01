# React Technical Interview Project

## 🎯 Project Overview

This is a **React technical interview project** designed to test a candidate's knowledge of React, TypeScript, and modern web development practices. The project contains **30+ intentional issues** that candidates need to identify and fix, covering various aspects of React development.

## 🏗️ Project Structure

```
src/
├── components/
│   ├── Cars/
│   │   ├── Cars.tsx          # Data transformation challenge
│   │   └── index.ts
│   ├── Users/
│   │   ├── Users.tsx         # User management with dynamic styling
│   │   └── index.ts
│   └── ColorSchemeSwitcher/
│       ├── ColorSchemeSwitcher.tsx  # Theme switching functionality
│       └── index.ts
├── utils/
│   └── colorUtils.ts         # Color contrast calculation utilities
├── App.tsx                   # Main application component
├── main.tsx                  # Application entry point
└── index.css                 # Global styles with CSS custom properties
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v18 or higher)
- npm or pnpm

### Installation
```bash
# Install dependencies
npm install
# or
pnpm install
```

### Development
```bash
# Start development server
npm run dev
# or
pnpm dev
```

### Build
```bash
# Build for production
npm run build
# or
pnpm build
```

## 🧪 Interview Challenges

The project is divided into **3 main parts**, each containing multiple issues to identify and fix:

### Part 1: Basket Component (`App.tsx`)
**Challenge**: Async state management and race conditions
- **Issues to find**: State closure problems, race conditions, missing error handling
- **Skills tested**: React hooks, async operations, state management

### Part 2: Users Component (`src/components/Users/Users.tsx`)
**Challenge**: Dynamic styling and user interface
- **Issues to find**: TypeScript errors, performance issues, accessibility problems
- **Skills tested**: TypeScript, dynamic styling, component optimization, accessibility

### Part 3: Cars Component (`src/components/Cars/Cars.tsx`)
**Challenge**: Data transformation and type safety
- **Issues to find**: Type definitions, data mapping logic, performance issues
- **Skills tested**: TypeScript, data manipulation, type safety

## 🎨 Features Implemented

### 1. Color Scheme Switcher
- **Dark/Light mode toggle** with persistent preferences
- **CSS custom properties** for theme management
- **System preference detection**
- **Smooth transitions** and hover effects

### 2. Dynamic User Cards
- **HSL color generation** based on name length
- **Automatic contrast calculation** for optimal text readability
- **WCAG compliant** color contrast ratios
- **Real-time user addition** with faker.js

### 3. Data Transformation
- **Multi-source data combination** (cars, colors, types)
- **Type-safe data mapping**
- **Reduce operations** for data processing

## 🛠️ Technologies Used

- **React 19** - Latest React with concurrent features
- **TypeScript** - Type safety and developer experience
- **Vite** - Fast build tool and development server
- **ESLint** - Code linting and quality
- **Prettier** - Code formatting
- **React Icons** - Icon library
- **Faker.js** - Mock data generation

## 🐛 Issues to Find (30+ Total)

### State Management Issues
- [ ] Race conditions in async operations
- [ ] Stale closure problems
- [ ] Missing error handling
- [ ] State update timing issues

### TypeScript Issues
- [ ] Missing type definitions
- [ ] Implicit any types
- [ ] Type assertion problems
- [ ] Interface/type inconsistencies

### Performance Issues
- [ ] Unnecessary re-renders
- [ ] Missing memoization
- [ ] Inefficient data processing
- [ ] Memory leaks

### Accessibility Issues
- [ ] Missing ARIA labels
- [ ] Keyboard navigation problems
- [ ] Color contrast issues
- [ ] Screen reader compatibility

### Code Quality Issues
- [ ] Code duplication
- [ ] Naming conventions
- [ ] Component structure
- [ ] Error boundaries

### CSS/Styling Issues
- [ ] CSS custom property usage
- [ ] Responsive design problems
- [ ] Theme consistency
- [ ] Performance optimizations

## 🎯 Evaluation Criteria

Candidates will be evaluated on:

1. **Problem Identification** (40%)
   - Ability to spot issues quickly
   - Understanding of React best practices
   - Knowledge of common pitfalls

2. **Solution Quality** (35%)
   - Correct implementation of fixes
   - Code quality and maintainability
   - Performance considerations

3. **Technical Knowledge** (25%)
   - TypeScript proficiency
   - React hooks understanding
   - Modern JavaScript features

## 📝 Instructions for Candidates

1. **Clone the repository** and install dependencies
2. **Run the development server** to see the application
3. **Identify all issues** in the codebase (30+ total)
4. **Fix the issues** following React best practices
5. **Document your changes** and explain your reasoning
6. **Ensure the application works** correctly after fixes

## 🔍 Tips for Success

- **Read the code comments** - they often hint at issues
- **Check the browser console** for errors
- **Test all functionality** thoroughly
- **Consider edge cases** and error scenarios
- **Follow React best practices** and TypeScript conventions
- **Pay attention to performance** implications

## 📚 Learning Resources

- [React Documentation](https://react.dev/)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [React Hooks Guide](https://react.dev/reference/react)
- [WCAG Accessibility Guidelines](https://www.w3.org/WAI/WCAG21/quickref/)

## 🤝 Contributing

This is an interview project, but suggestions for improvements are welcome:
- Additional challenge scenarios
- New issue types to include
- Better documentation
- Performance optimizations

---

**Good luck with your React technical interview! 🚀**