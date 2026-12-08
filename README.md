# Ethora chat in Angular

A minimal sample that embeds the React chat from
[`@ethora/chat-component`](https://www.npmjs.com/package/@ethora/chat-component)
in an Angular app. There is no dedicated Angular package: a small wrapper
component mounts the React tree.

## Run

```bash
npm install
```

```bash
npm start
```

Open http://localhost:4200, paste a user JWT issued by your backend and press
"Open chat".

## Add it to your app

1. Install the packages:

```bash
npm install @ethora/chat-component react@18 react-dom@18
```

2. In `angular.json`, add the chat stylesheet to `styles`. The package does not
   import it by itself:

```json
"node_modules/@ethora/chat-component/dist/main.css"
```

and allow the CommonJS React packages:

```json
"allowedCommonJsDependencies": ["react", "react-dom"]
```

3. Copy [`ethora-chat.component.ts`](src/app/ethora-chat.component.ts) and use it:

```html
<app-ethora-chat [config]="config" />
```

See [`app.component.ts`](src/app/app.component.ts) for the config.

## Notes

- Create `config` once and keep the same object. The server endpoints in the
  sample are the Ethora Cloud ones; change them for a self-hosted server.
- The wrapper needs a container with a height.
- Call `logoutService.performLogout()` when the user signs out. Removing the
  component from the page does not end the chat session.
- Load the chat lazily (`@defer` or a lazy route). Import only types from the
  package in eagerly loaded files, otherwise the whole chat lands in the initial
  bundle (about 1.6 MB instead of 160 kB in this sample).
- Do not enable `setRoomJidInPath`: it changes the URL without Angular Router.
- One chat per page. The chat state is global.
- React 18 is used because some dependencies of the chat do not yet declare
  React 19 support.

## What was checked

With Angular 20.3, React 18 and `@ethora/chat-component` 26.12.2: the production
build, the chat mounting inside Angular, the server rejecting an invalid token,
and sign out. Messaging with a valid account, file preview, calls, push
notifications and SSR were not tested.
