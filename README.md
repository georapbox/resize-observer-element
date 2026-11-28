[![npm version](https://img.shields.io/npm/v/@georapbox/resize-observer-element.svg)](https://www.npmjs.com/package/@georapbox/resize-observer-element)
[![npm license](https://img.shields.io/npm/l/@georapbox/resize-observer-element.svg)](https://www.npmjs.com/package/@georapbox/resize-observer-element)

[demo]: https://georapbox.github.io/resize-observer-element/
[license]: ./LICENSE
[changelog]: ./CHANGELOG.md

# &lt;resize-observer&gt;

A custom element that offers a declarative interface to the [ResizeObserver API](https://developer.mozilla.org/docs/Web/API/ResizeObserver).

[API documentation](#api) &bull; [Demo][demo]

## Installation

```sh
npm install @georapbox/resize-observer-element
```

## Registration

The package exports the element class without registering it by default.

### Manual registration

```js
import { ResizeObserverElement } from '@georapbox/resize-observer-element';

ResizeObserverElement.define();
```

The element is registered only if its tag name is not already defined in the specified registry.

#### Registration options

The static `define()` method accepts an optional configuration object:

| Option | Type | Default | Description |
| ------ | ---- | ------- | ----------- |
| `prefix` | string | `""` | Prefix to prepend to the default tag name. |
| `registry` | CustomElementRegistry | `globalThis.customElements` | The registry in which to define the element. |

Alternatively, to register the element with a custom tag name prefix:

```js
ResizeObserverElement.define({ prefix: 'my' });
// Registers <my-resize-observer>
```

### Automatic registration

Import the `/define` entry point to automatically register the element with its default tag name.

```js
import '@georapbox/resize-observer-element/define';
```

## Usage

Once registered, use the custom element in your HTML:

```html
<resize-observer>
  <p>Lorem, ipsum dolor sit amet consectetur adipisicing elit.</p>
  <p>Quas quo aliquam iure ipsa laborum! Deleniti doloremque quaerat sunt, esse fugit.</p>
  <p>Molestias, libero laborum minus facere ullam iusto eius in adipisci quaerat autem placeat quisquam.</p>
</resize-observer>
```

## API

### Properties and attributes

| Name | Attribute | Type | Default | Reflects | Description |
| ---- | --------- | ---- | ------- | -------- | ----------- |
| `paused` | `paused` | boolean | `false` | Yes | Pauses observation when enabled. Removing the attribute or setting the property to false resumes observation. |

### Slots

| Name | Description |
| ---- | ----------- |
| (default) | The elements to observe for size changes. |

### Methods

| Name | Type | Description | Arguments |
| ---- | ---- | ----------- | --------- |
| `define` | Static | Registers the custom element in the specified registry, unless already defined. | `options?: { prefix?: string, registry?: CustomElementRegistry }` |

### Events

| Name | Type | Description | Event Detail |
| ---- | ---- | ----------- | ------------ |
| `resize-observer-change` | CustomEvent | Dispatched when the `ResizeObserver` reports resize observations. | `{ entries: ResizeObserverEntry[] }` |

## Changelog

For API updates and breaking changes, check the [CHANGELOG][changelog].

## Development setup

### Prerequisites

The project requires `Node.js` and `npm` to be installed in your environment. Preferably, use [nvm](https://github.com/nvm-sh/nvm) Node Version Manager and use the version of Node.js specified in the `.nvmrc` file by running `nvm use`.

### Install dependencies

Install the project dependencies by running the following command.

```sh
npm install
```

### Build for development

Watch for changes and start a development server by running the following command.

```sh
npm start
```

### Linting

Lint the code by running the following command.

```sh
npm run lint
```

### Testing

The tests use Playwright to run in real browsers. Install the required browser binaries if they are not already installed:

```sh
npx playwright install
```

Run the tests using any of the following commands:

```sh
npm test
npm run test:watch # watch mode
```

### Build for production

Create a production build by running the following command.

```sh
npm run build
```

### Git hooks

This repository includes a pre-commit hook that runs linting and formatting checks before each commit.

To enable the hook, run the following command from the repository root:

```sh
git config --local core.hooksPath .githooks
```

This configuration only needs to be applied once per clone and does not affect other repositories.

To verify that the hook is enabled, run:

```sh
git config --local --get core.hooksPath
```

To disable the hook, run:

```sh
git config --local --unset core.hooksPath
```

## License

[The MIT License (MIT)][license]
