# Moon Menu Local Share Design

## Goal

Build a WeChat mini program for a private canteen experience where one person chooses dishes locally and sends the resulting menu plus ingredient list asynchronously through WeChat, without servers, domains, cloud development, or monthly fees.

## Product Shape

Moon Menu is a warm, refined ordering app. It starts with a rich catalog across Chinese food, Western food, desserts, and drinks. The ordering flow should feel like browsing a small personal canteen menu rather than operating a delivery app.

The app stores all data locally through WeChat storage. After dishes are selected, the app creates a "today's menu" view and a consolidated shopping list. The sender can copy the text list and can generate a shareable receipt-style image canvas for sending through WeChat.

`menu_bar.jpg` is reserved as app-avatar material only. It must not be used as a page hero, cover, background, or in-app decorative asset.

## Main Features

- Browse dishes by category with image-style visual panels, ingredients, seasonings, and method summaries.
- Add dishes to today's menu with quantity and taste notes.
- Generate a consolidated shopping list by merging repeated ingredients and seasonings.
- Randomly compose one meal for moments when the ordering person has no preference.
- Add a custom dish from pasted text and optionally attach image or video references.
- Export the current menu as a copyable text message.
- Render the current menu and shopping list to a warm receipt-style canvas image.

## Architecture

The mini program is a local-first app with small, testable JavaScript modules:

- `data/dishes.js` contains built-in dish data.
- `utils/storage.js` wraps WeChat local storage.
- `utils/menu.js` owns cart, shopping-list, random-meal, and text-export behavior.
- `utils/importer.js` parses pasted text into a custom dish draft.
- `pages/index` handles browsing and ordering.
- `pages/today` handles selected dishes, shopping list, copy/share image, and notes.
- `pages/random` generates meals and adds them to today's menu.
- `pages/add` handles manual dish creation and media attachment placeholders.

## Visual Direction

The interface should be warm but not cluttered: cream background, cherry and rose accents, sage green secondary accents, ink-brown text, soft paper texture, compact rounded dish cards, and restaurant receipt details. It should avoid a futuristic dashboard feeling.

## Data And Privacy

All data remains on the device. Sharing happens only when the user taps copy or saves/shares the generated image. No network calls are required for the first version.

## Testing

Core business logic is covered with Node's built-in test runner:

- Shopping-list aggregation.
- Random-meal category coverage.
- Pasted text parsing.
- Text export formatting.

