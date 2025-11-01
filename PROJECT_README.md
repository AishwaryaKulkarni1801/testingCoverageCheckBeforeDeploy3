# Angular CI/CD with Test Coverage Check and GitHub Pages Deploy

This project demonstrates an Angular application with automated CI/CD pipeline that:
- ✅ Runs tests and checks code coverage (minimum 80% required)
- ✅ Deploys to GitHub Pages only if tests pass and coverage is met
- ✅ Stops deployment if any tests fail or coverage is below threshold

## 🚀 Live Demo

The application is automatically deployed to GitHub Pages at:
**https://aishwaryakulkarni1801.github.io/testingCoverageCheckBeforeDeploy3/**

## 📋 Project Overview

### Framework & Tools
- **Frontend**: Angular 16
- **Testing**: Jest with coverage reporting
- **CI/CD**: GitHub Actions
- **Deployment**: GitHub Pages
- **Coverage Threshold**: 80% minimum for all metrics (lines, functions, branches, statements)

### Key Features
- 🔍 **Comprehensive Testing**: All components have unit tests
- 📊 **Coverage Reporting**: HTML and JSON coverage reports
- 🛡️ **Quality Gates**: Deployment blocked if tests fail or coverage < 80%
- 🚀 **Automated Deployment**: Successful tests trigger automatic deployment
- 📱 **Responsive Design**: Mobile-friendly Angular application

## 🔧 Local Development

### Prerequisites
- Node.js 18+
- npm or yarn

### Setup & Installation
```bash
# Clone the repository
git clone https://github.com/AishwaryaKulkarni1801/testingCoverageCheckBeforeDeploy3.git
cd testingCoverageCheckBeforeDeploy3

# Install dependencies
npm install

# Start development server
npm start
```

### Available Scripts
```bash
# Development
npm start                  # Start dev server (http://localhost:4200)
npm run build             # Build for production

# Testing
npm test                  # Run tests in watch mode
npm run test:ci           # Run tests once with coverage (CI mode)
npm run test:coverage     # Run tests with coverage report

# Testing Commands Used in CI/CD
npm run test -- --coverage --watchAll=false  # CI/CD test command
```

## 🔄 CI/CD Pipeline

### Workflow Triggers
- **Push to main branch**: Triggers full CI/CD pipeline
- **Pull Request to main**: Runs tests only (no deployment)

### Pipeline Stages

#### 1️⃣ Test & Coverage Check
- Installs dependencies with `npm ci`
- Runs Jest tests with coverage: `npm run test -- --coverage --watchAll=false`
- Validates coverage meets 80% threshold for:
  - Lines coverage
  - Functions coverage
  - Branches coverage
  - Statements coverage
- ❌ **Fails and stops pipeline** if any test fails or coverage < 80%

#### 2️⃣ Build & Deploy (Only if tests pass)
- Builds Angular app for production
- Configures GitHub Pages with correct base href
- Deploys to GitHub Pages
- ✅ **Only runs if all tests pass and coverage ≥ 80%**

#### 3️⃣ Notification
- Reports deployment status
- Provides links to live application
- Details any failures

### Coverage Requirements
The pipeline enforces these minimum coverage thresholds:
```javascript
coverageThreshold: {
  global: {
    branches: 80,
    functions: 80,
    lines: 80,
    statements: 80,
  },
}
```

## 📁 Project Structure

```
├── .github/
│   └── workflows/
│       └── deploy.yml          # GitHub Actions CI/CD pipeline
├── src/
│   ├── app/
│   │   ├── header/             # Header component with tests
│   │   ├── app.component.*     # Main app component
│   │   └── app.module.ts       # App module
│   └── ...
├── coverage/                   # Test coverage reports (auto-generated)
├── jest.config.js             # Jest configuration
├── package.json               # Dependencies and scripts
└── README.md                  # This file
```

## 🧪 Testing Strategy

### Test Coverage
- **Unit Tests**: All components have comprehensive unit tests
- **Component Testing**: Tests component creation, methods, and templates
- **Integration Testing**: Tests component interactions and template rendering

### Test Files
- `src/app/app.component.spec.ts` - Main app component tests
- `src/app/header/header.component.spec.ts` - Header component tests

### Running Tests Locally
```bash
# Run tests in watch mode (development)
npm test

# Run tests once with coverage (matches CI)
npm run test:ci

# View coverage report
# After running tests with coverage, open: coverage/index.html
```

## 🚀 Deployment

### Automatic Deployment
- **Trigger**: Every push to `main` branch
- **Condition**: All tests pass AND coverage ≥ 80%
- **Destination**: GitHub Pages
- **URL**: https://aishwaryakulkarni1801.github.io/testingCoverageCheckBeforeDeploy3/

### Manual Deployment (if needed)
```bash
# Build for production
npm run build

# The built files will be in dist/testing-coverage-check-before-deploy3/
```

## 🔧 Configuration Files

### GitHub Actions Workflow (`.github/workflows/deploy.yml`)
- Comprehensive CI/CD pipeline
- Coverage threshold validation
- Conditional deployment
- Artifact uploads

### Jest Configuration (`jest.config.js`)
- Angular preset
- Coverage settings
- Module resolution
- File transformation rules

### Angular Configuration (`angular.json`)
- Build settings
- Asset management
- Production optimizations

## 📊 Monitoring & Reports

### Coverage Reports
After running tests with coverage, detailed reports are available:
- **HTML Report**: `coverage/index.html` (visual coverage report)
- **JSON Report**: `coverage/coverage-summary.json` (machine-readable)

### CI/CD Monitoring
- GitHub Actions tab shows pipeline status
- Coverage artifacts uploaded for each run
- Deployment logs available in Actions history

## 🛠️ Troubleshooting

### Common Issues

1. **Tests Failing Locally**
   ```bash
   # Clear Jest cache
   npx jest --clearCache
   
   # Reinstall dependencies
   rm -rf node_modules package-lock.json
   npm install
   ```

2. **Coverage Below 80%**
   - Add more unit tests to components
   - Test edge cases and error conditions
   - Ensure all methods and branches are covered

3. **Deployment Failed**
   - Check GitHub Actions logs
   - Verify all tests pass locally
   - Confirm coverage meets 80% threshold

### Debugging Commands
```bash
# Run specific test file
npx jest src/app/app.component.spec.ts

# Run tests with verbose output
npm test -- --verbose

# Generate coverage report only
npm run test:coverage
```

## 📝 License

This project is licensed under the MIT License.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Add tests for new features
4. Ensure coverage stays ≥ 80%
5. Submit a pull request

---

**Note**: This pipeline ensures code quality by requiring both passing tests and adequate test coverage before deployment. This prevents broken or inadequately tested code from reaching production.