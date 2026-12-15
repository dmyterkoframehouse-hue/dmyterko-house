# Local development and deployment

## Develop locally

1. Install Node.js 22 or newer and npm.
2. In this folder, install dependencies and start the local development server:

   ```bash
   npm install
   npm run dev
   ```

3. Open the local URL printed by the terminal (usually `http://localhost:5173`).
4. Before preparing a future release, run `npm run build`. `npm run start` starts the built app locally.

The original project README contains additional notes about photos and content files.

## Deploy to the existing ChatGPT Site

This project is hosted as a ChatGPT Site and uses its Sites deployment workflow. Publishing requires access to the existing Dmyterko House Site in the owner's ChatGPT account. Keep the existing project identity in `.openai/hosting.json`; do not create a second Site for this source. After making and reviewing changes, synchronize the source to that Site and use the Sites workflow to save and deploy the intended version. The source archive does not include access tokens, account credentials, or private environment variables.

This package is a read-only export of production version 30. The deployment guide was added for the archive and is not part of the deployed source commit.
