<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />
</div>

# Run and deploy your AI Studio app

This contains everything you need to run your app locally.

View your app in AI Studio: https://ai.studio/apps/drive/1zXxY6vZAFSX7lUposctiEu-c5dWPg3Rm

## Provider availability and key handling

This repository is a browser application and does not contain a provider key or
server. When embedded in MahdiArts.ir, its text chat uses the site's same-origin
`/api/mahdiyar/chat` endpoint; the provider binding and quota checks stay in the
site's Cloudflare Worker. A standalone build has no matching backend and fails
closed. Image generation, transcription, text-to-speech, and live voice remain
disabled. Never add provider keys to Vite `define`, browser environment
variables, or static build assets.

## Run Locally

**Prerequisites:**  Node.js


1. Install dependencies:
   `npm install`
2. Run the app:
   `npm run dev`

The UI can be previewed locally; AI features remain unavailable until a secure
server-side provider integration is implemented.

The **Preview** tab contains three fixed synthetic scenarios for account help,
product guidance, and religious questions. It does not call AI, send network
requests, read account data, access the microphone or files, or save chat input.
The religious example intentionally provides no answer or citation while no
reviewed source collection is configured. These examples are not live service
capabilities.
