<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://ai.google.dev/static/site-assets/images/share-ais-513315318.png" />
</div>

# Run and deploy your AI Studio app

This contains everything you need to run your app locally.

View your app in AI Studio: https://ai.studio/apps/3d415fa5-9df2-4e12-9233-261de1b4fbeb

## Run Locally

**Prerequisites:**  Node.js


1. Install dependencies:
   `npm install`
2. Set the `GEMINI_API_KEY` in [.env.local](.env.local) to your Gemini API key
3. Run the app:
   `npm run dev`

## Portfolio launch checklist

Use Node 22 or newer. Run `npm ci`, `npm run lint`, `npm test`, and `npm run build`.
The tests mock the Web3Forms endpoint. They do not send email.

### Contact form

Create a form at https://app.web3forms.com/onboarding/create for your receiving inbox.
Paste its public form access key into `VITE_WEB3FORMS_ACCESS_KEY` in `.env.local`.
Set the same variable in your hosting platform’s build environment. Restart
`npm run dev` or rebuild and redeploy after changing it. Vite includes this
value in the browser bundle, so only use the public form key here.

The form posts directly to Web3Forms and works with static hosting of `dist`.
No separate API server is needed. Without a key, visitors can open their
draft in their email app. Test from your deployed domain and confirm receipt
and the reply address in your inbox. Web3Forms acceptance does not guarantee
inbox delivery.

### Documents

Review or replace `public/resume.pdf` before publishing. It was prepared from
the portfolio data. Add each public verification URL as the optional `link`
field in the matching certification in `src/data.ts`. Without a URL the card
opens an email draft requesting proof. Keep private records out of `public`.
