# Angular External Configuration Demo

This project demonstrates how to implement external configuration management in Angular applications, eliminating the need for multiple environment files and enabling dynamic configuration loading at runtime.

## 🚀 Features

- **No Environment Files**: Eliminates the need for separate `environment.ts` files
- **Dynamic Configuration**: Loads configuration from external JSON files at runtime
- **Multiple Detection Strategies**: Auto-detects environment based on hostname, URL parameters, or manual selection
- **Fallback Support**: Provides default configuration if external files fail to load
- **Type Safety**: Full TypeScript support with interfaces
- **Service Integration**: Examples of how to use configuration in services
- **Feature Flags**: Built-in feature flag system
- **Easy Deployment**: Simply update JSON files without rebuilding the app

## 🔧 Development

### Running the Application

```bash
# Install dependencies
npm install

# Start development server
npm start

# The app will be available at http://localhost:4200
```

Once the server is running, open your browser and navigate to `http://localhost:4200/`. The application will automatically reload whenever you modify any of the source files.

## Code scaffolding

Angular CLI includes powerful code scaffolding tools. To generate a new component, run:

```bash
ng generate component component-name
```

For a complete list of available schematics (such as `components`, `directives`, or `pipes`), run:

```bash
ng generate --help
```

## Building

To build the project run:

```bash
ng build
```

This will compile your project and store the build artifacts in the `dist/` directory. By default, the production build optimizes your application for performance and speed.

## Running unit tests

To execute unit tests with the [Karma](https://karma-runner.github.io) test runner, use the following command:

```bash
ng test
```

## Running end-to-end tests

For end-to-end (e2e) testing, run:

```bash
ng e2e
```

Angular CLI does not come with an end-to-end testing framework by default. You can choose one that suits your needs.

## Additional Resources

For more information on using the Angular CLI, including detailed command references, visit the [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli) page.
