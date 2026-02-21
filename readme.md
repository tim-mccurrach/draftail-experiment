# Draftail Editor with Color Selector Plugin

A minimal app running a [Draftail](https://www.draftail.org/) rich text editor with a custom color selector plugin.

## Getting Started

```bash
npm install
npm run start
```

This starts a development server at `http://localhost:3000`.

## Color Selector Plugin

The editor toolbar includes a dropdown that lets you apply one of four text colors: **Red**, **Blue**, **Green**, or **Yellow**. Select some text and pick a color from the dropdown to apply it. Choose the blank "Color" option to remove the color.

The plugin lives in `src/ColorSelector.js` and works by toggling Draft.js inline styles via the Draftail `controls` prop.

## Build for Production

```bash
npm run build
```

Output goes to the `dist/` folder.
