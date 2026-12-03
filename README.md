<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />
</div>

# Run and deploy your AI Studio app

This contains everything you need to run your app locally.

View your app in AI Studio: https://ai.studio/apps/drive/1zXxY6vZAFSX7lUposctiEu-c5dWPg3Rm

## Provider availability and key handling

AI generation, image requests, transcription, text-to-speech, and live voice are
disabled in this browser build. This repository does not provide an authenticated
server-side AI endpoint, so the application fails closed and does not send user
content to a model provider. Never add provider keys to Vite `define`, browser
environment variables, or static build assets. Re-enable these features only
after a separately reviewed server-side integration is configured.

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
