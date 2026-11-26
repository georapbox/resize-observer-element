[![npm version](https://img.shields.io/npm/v/@georapbox/resize-observer-element.svg)](https://www.npmjs.com/package/@georapbox/resize-observer-element)
[![npm license](https://img.shields.io/npm/l/@georapbox/resize-observer-element.svg)](https://www.npmjs.com/package/@georapbox/resize-observer-element)

[demo]: https://georapbox.github.io/resize-observer-element/
[license]: https://github.com/georapbox/resize-observer-element/blob/main/LICENSE
[changelog]: https://github.com/georapbox/resize-observer-element/blob/main/CHANGELOG.md

# &lt;resize-observer&gt;

A custom element that offers a declarative interface to the [ResizeObserver API](https://developer.mozilla.org/docs/Web/API/ResizeObserver).

[API documentation](#api) &bull; [Demo][demo]

## Installation

Install the package using npm:

```sh
npm install @georapbox/resize-observer-element
```

## Registration

By default, the package exports the element class without registering it.
This lets the application decide when the custom element is defined.

### Manual registration

Import the `ResizeObserverElement` class and call its static `define()` method:

```js
import { ResizeObserverElement } from '@georapbox/resize-observer-element';

ResizeObserverElement.define();
```

This registers `<resize-observer>` in the global `customElements` registry.

You only need to call `ResizeObserverElement.define()` once. Subsequent calls are ignored if the tag name is already registered.

### Automatic registration

If you don't need control over registration, import the convenience entry point:

```js
import '@georapbox/resize-observer-element/define';
```

This automatically registers `<resize-observer>` with its default name.

You can also import the `ResizeObserverElement` class from this entry point:

```js
import { ResizeObserverElement } from '@georapbox/resize-observer-element/define';
```

There is no need to call `ResizeObserverElement.define()` when using this entry point.

### Custom element names

You can provide a `prefix` to register the element under a different name:

```js
import { ResizeObserverElement } from '@georapbox/resize-observer-element';

ResizeObserverElement.define({ prefix: 'my' });
```

This registers `<my-resize-observer>` instead of `<resize-observer>`.

You must use the prefixed name in your HTML:

```html
<my-resize-observer></my-resize-observer>
```

> [!NOTE]
> A custom element constructor can only be registered under one name within the same registry. Choose either the default name or a custom prefix for a given registry.

### Custom element registry

You can specify a custom element registry using the `registry` option:

```js
import { ResizeObserverElement } from '@georapbox/resize-observer-element';

const registry = new CustomElementRegistry();

ResizeObserverElement.define({ registry });
```

By default, the global `customElements` registry is used. You can also provide a [scoped custom element registry](https://developer.mozilla.org/en-US/docs/Web/API/Web_components/Using_custom_elements#scoped_custom_element_registries) to register the elements within a specific scope.

> [!NOTE]
> Scoped registries must be associated with a DOM scope before their registered elements can be used. Check browser compatibility if you need to support older browsers.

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

Run the tests by running any of the following commands.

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
