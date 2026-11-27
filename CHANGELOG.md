# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),  
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

## [3.0.0] - 2026-11-27

### Breaking Changes

- **Explicit Package Exports**: Added a formal `exports` map to `package.json`.
  - **Supported entry points**: `@georapbox/resize-observer-element`, `@georapbox/resize-observer-element/define`, and `@georapbox/resize-observer-element/custom-elements.json`.
  - **Impact**: Direct imports from internal package paths (e.g., `@georapbox/resize-observer-element/dist/...`) are no longer part of the supported public API and may fail in environments that enforce package exports.
  - **Action Required**: Use the main package entry point for manual registration or the `/define` entry point for automatic registration.
- **Method Renaming**: Renamed the static `defineCustomElement()` method to `define()`, with a new options object supporting `prefix` and `registry`.
  - **Action Required**: Replace `ResizeObserverElement.defineCustomElement()` with `ResizeObserverElement.define()`. To customize the tag name, use the `prefix` option instead of passing a string. For example, `ResizeObserverElement.define({ prefix: 'my' })` registers `<my-resize-observer>`. Arbitrary tag names are no longer supported.
- **Event Renaming**: Renamed `resize-observer:resize` to `resize-observer-change`.
  - **Action Required**: Update event listeners to use the new event name. The event payload remains unchanged, with `event.detail.entries` containing an array of `ResizeObserverEntry` objects.
- **Property and Attribute Renaming**: Renamed the `disabled` property and attribute to `paused` to better reflect their purpose.
  - **Action Required**: Replace `disabled` with `paused` in both HTML attributes and JavaScript property access. The behavior remains unchanged: setting `paused` to `true` stops resize observation, while setting it to `false` resumes it.
- **Node.js Requirements**: Updated the declared engine requirements to Node.js 24 or later and npm 11.17.0 or later.

### Added

- **Automatic Registration Entry Point**: Added a `/define` package entry point that automatically registers the custom element using its default tag name.
- **Custom Element Registration Options**: Added support for custom tag name prefixes and custom element registries, including scoped registries, through the static `define()` method.
- **State-Preserving Moves**: Added support for the `connectedMoveCallback()` lifecycle method, preserving the existing observer and its observation targets when the element is moved using `Element.moveBefore()`.
- **Custom Elements Manifest**: Added support for generating a Custom Elements Manifest using `@custom-elements-manifest/analyzer`, including an `analyze` script and `customElements` package metadata.
- **Documentation Deployment**: Added scripts for building and deploying the documentation to GitHub Pages.
- **Development Workflow**: Added a pre-commit hook to run linting and formatting checks before commits.

### Changed

- **Observer Lifecycle**: Refactored observer initialization and cleanup to follow the custom element's connection lifecycle. The observer instance is created on connection, retained while observation is paused, and released on disconnection.
- **Observation Target Management**: Simplified the management of observed elements by removing the internal collection of observation targets and using the native `ResizeObserver.disconnect()` method before observing the elements currently assigned to the default slot.
- **Boolean Attribute Handling**: Updated attribute change handling to react only to changes in the presence of the `paused` attribute, avoiding unnecessary observer operations when its string value changes.
- **Custom Event Dispatching**: Introduced a shared internal event dispatching method for consistent event creation and configuration.
- **Build Process**: Updated the build process to reuse the main module in the auto-defined entry point instead of creating a separate bundle.
- **TypeScript Support**: Refined JSDoc annotations and type definitions for improved tooling and editor support.
- **Tests**: Reorganized and expanded the test suite to cover custom element registration, property reflection, slot assignment, resize events, multiple observation targets, dynamic slot changes, and lifecycle behavior.
- **Documentation**: Updated the README with registration options, package imports, and API details. Replaced the existing interactive demo with a dependency-free example using native range inputs, live dimension reporting, pause and resume controls, and a collapsible code sample.
- Updated development dependencies.

### Fixed

- Fixed an issue where changing the observation state while the custom element was disconnected could unintentionally restart resize observation.
- Prevented observer initialization when a queued `connectedCallback()` is executed after the element has already been disconnected.

## [2.0.1] - 2024-08-22

### Added

- Added TypeScript declaration files.

### Changed

- Replaced Parcel with esbuild for bundling.
- Updated ESLint to use flat configuration.
- Adopted Prettier for code formatting.
- Updated development dependencies.

## 2.0.0 - 2022-11-18

### Breaking Changes

- **Distribution Changes**: Only minified production builds are included in the `dist` directory.

### Changed

- Refactored the implementation to use private class fields.
- Replaced Rollup.js with Parcel.js for bundling.
- Updated development dependencies.

## 1.0.1 - 2022-06-27

### Changed

- Enabled `composed: true` for all dispatched events, allowing them to propagate across shadow DOM boundaries.

## 1.0.0 - 2022-04-28

### Added

- Initial release.

[unreleased]: https://github.com/georapbox/resize-observer-element/compare/v3.0.0...HEAD
[3.0.0]: https://github.com/georapbox/resize-observer-element/compare/v2.0.1...v3.0.0
[2.0.1]: https://github.com/georapbox/resize-observer-element/releases/tag/v2.0.1
