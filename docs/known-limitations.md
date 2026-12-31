# Known Limitations

## Login does not persist where third-party cookies are blocked

**Status:** known, not fixed. It existed before the custom domain was added and is the same on both frontend addresses.

**What happens:** signing in succeeds, but after a reload or on the next request to the API the user is signed out again.

**Why:** the frontend (`rewear.paulsonj.me` or `rewear-swap.vercel.app`) and the API (`clothing-exchange-marketplace.onrender.com`) are on different sites. The session is an `HttpOnly` cookie of the API address, so the browser treats it as a third-party cookie. `SameSite=None; Secure` allows such a cookie, but a browser may still refuse to send it.

**Checked on 31 December 2026 with Playwright, on both addresses unless noted:**

| Browser | Sign in | Still signed in after a reload |
|---|---|---|
| Chromium, default settings | Yes | Yes |
| Firefox, default settings | Yes | Yes |
| Firefox, third-party cookies blocked (`rewear-swap.vercel.app` only) | Yes | No |
| WebKit, default settings | Yes | No |

WebKit is the engine of Safari and of the browsers on iPhone and iPad. The test used Playwright's WebKit on Windows, not Safari itself, so Safari is expected to behave the same way but was not tested.

**Not affected:** browsing listings, search and every other page that needs no login.

**Workaround:** use a browser that allows third-party cookies for the site.

**Possible fix, not planned:** serve the API from the same site as the frontend, so that the cookie is first-party. That changes the deployment and the cookie rules, and needs its own review.
