# Xavier Ncuti — Portfolio

A responsive React portfolio with a project gallery, experience timeline, booking link, and contact form.

```sh
npm ci --legacy-peer-deps
npm start
```

```sh
npm run build
CI=true npm test -- --watchAll=false --runInBand --watchman=false
```

Deploy the generated `build/` directory to your existing static host. The existing Netlify redirects are preserved. No Firebase service or private email credentials are required.

## Project images

The seven original project screenshots were exported from the existing Google Cloud Storage bucket using Browser MCP. Donzela's preview was captured from its public landing page using Browser MCP. All project images are stored under `public/images/projects/` and served with the portfolio on the existing host, with no separate image-storage account or billing plan. Keep these files when deploying.

Edit project details, image filenames, experience, social links, the booking URL, and the recipient address in `src/services/data.js`. Image paths respect `PUBLIC_URL`. Projects have an accessible fallback if an image cannot load.

## Motion

Project filters animate card positions, fade outgoing previews, stagger new cards, and resize the gallery smoothly. Rapid selections cancel unfinished transitions and continue from the current positions. The hero, section entrances, mobile menu, and hover states also use subtle transitions.

Individual project cards and experience entries reveal as they enter the viewport, with a short stagger for items side by side. Scroll reveals run once per appearance, including cards added by filtering. Keyboard focus shows pending content immediately, and the scroll effects run independently of project filter animations.

Motion follows the system's reduced-motion preference, including changes made while the site is open. Filtering remains immediate when motion is reduced or the browser animation API is unavailable. Animations use browser APIs without an additional animation dependency.

## Contact form: one-time activation

The form uses [FormSubmit](https://formsubmit.co/), a free form-to-email service with [unlimited forms and submissions](https://formsubmit.co/documentation). It replaces the previous EmailJS integration and its environment variables.

Before the form can deliver messages:

1. Run or deploy the site over HTTP(S), submit a test enquiry from the contact form, and check `ncuti60@gmail.com` (including spam) for FormSubmit's activation email.
2. Click the confirmation link in that email. Activation must be completed by the inbox owner.
3. Submit another test enquiry from the deployed site and verify it arrives. Repeat activation if FormSubmit requests it for a different origin or a changed recipient.

The inbox owner confirmed activation during setup. A second authorized live test returned a successful FormSubmit response, and the form displayed its success state and cleared the draft. Inbox receipt has not been independently verified. Automated tests mock the provider; check delivery again after deploying to the production origin.

The form validates and trims inputs, includes a hidden spam trap, prevents duplicate submissions, and aborts stalled requests after 15 seconds. Errors retain the draft and offer direct email. Success means the provider accepted the request, not that inbox delivery was independently verified. Submissions pass through FormSubmit; its [privacy policy](https://formsubmit.co/privacy.pdf) is linked beside the form.

[Web3Forms](https://web3forms.com/) is another option with 250 free submissions per month. It requires a verified email and form access key; it is not used by this implementation.

## Validation

Contact tests cover invalid fields, provider response formats, activation/error responses, duplicate requests, draft preservation, retry, timeout, and the spam trap. Project tests cover accessible filtered results, rapid selections, interrupted animations, reduced motion, animation API fallback, and cleanup on unmount. Scroll tests cover individual reveals, stagger, focus, dynamic cards, filter coordination, reduced motion, and API fallback. Browser checks cover desktop/mobile layouts, scroll reveals, menu transitions, animated project filtering and resizing, and local image loading.
