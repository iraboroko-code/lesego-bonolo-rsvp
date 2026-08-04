# Setting Up Your RSVP Backend (Free, ~10 minutes)

Right now, RSVP responses only save to the guest's own phone/browser.
To collect every guest's RSVP in one central place you can view from
`rsvp-responses.html`, you need a free Firebase backend. No coding
required — just follow these steps once.

## Step 1: Create a Firebase project

1. Go to https://console.firebase.google.com
2. Sign in with any Google account.
3. Click **Add project**.
4. Name it something like `lesego-bonolo-rsvp`.
5. You can turn off Google Analytics for this project (not needed).
6. Click **Create project**, then **Continue**.

## Step 2: Create a Firestore database

1. In your new project, click **Build > Firestore Database** in the left menu.
2. Click **Create database**.
3. Choose a location close to you (e.g. one in Europe or Africa if available).
4. Select **Start in production mode**, then click **Create**.

## Step 3: Set the security rules

1. In Firestore, click the **Rules** tab.
2. Replace the contents with the rules below, then click **Publish**:

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /rsvps/{docId} {
      allow create: if true;
      allow read, delete: if request.auth != null;
      allow update: if false;
    }
  }
}
```

> This lets any guest submit an RSVP without logging in, but only
> someone signed in (you, the host) can view or delete responses.

## Step 4: Turn on Email/Password sign-in

1. In the left menu, click **Build > Authentication**.
2. Click **Get started**.
3. Click **Email/Password** in the provider list, toggle it **Enabled**, click **Save**.

## Step 5: Create your first host login

The dashboard now logs in with a **username**, not an email — but
Firebase's own console still only has an "email" field, so for this
one, first, bootstrap account you need to type your chosen username
followed by `@lb-rsvp-host.local`.

1. Still in **Authentication**, click the **Users** tab.
2. Click **Add user**.
3. In the "Email" field, type your username followed by
   `@lb-rsvp-host.local` — for example, if you want to log in as
   `host1`, type `host1@lb-rsvp-host.local`.
4. Enter the password you want to use.
5. Click **Add user**.

You'll then log in on the site using just `host1` (not the full
`@lb-rsvp-host.local` part) and your password.

**Adding more users later:** you don't need to come back to this
console again. Once you're logged into `rsvp-responses.html`, click
**Manage Users** at the top of the dashboard to add more host logins
(e.g. for your partner) directly from a form — usernames only, no
email trick needed there. Note: the dashboard can only *add* users,
not list or remove them — removing a user still requires coming back
here to the **Users** tab and deleting them.

## Step 6: Get your config keys

1. Click the **gear icon** next to "Project Overview" > **Project settings**.
2. Scroll down to **Your apps**, click the **</>** (Web) icon.
3. Give the app a nickname (e.g. "RSVP site"), click **Register app**.
4. You'll see a code block with a `firebaseConfig` object — it looks like this:

```js
const firebaseConfig = {
  apiKey: "AIzaSy...",
  authDomain: "lesego-bonolo-rsvp.firebaseapp.com",
  projectId: "lesego-bonolo-rsvp",
  storageBucket: "lesego-bonolo-rsvp.appspot.com",
  messagingSenderId: "123456789",
  appId: "1:123456789:web:abcdef123456"
};
```

5. Copy those six values.

## Step 7: Paste your values into `firebase-config.js`

Open **firebase-config.js** in this folder and replace the placeholder
values with your own six values from Step 6:

```js
window.LB_FIREBASE_CONFIG = {
  apiKey: "AIzaSy...",
  authDomain: "lesego-bonolo-rsvp.firebaseapp.com",
  projectId: "lesego-bonolo-rsvp",
  storageBucket: "lesego-bonolo-rsvp.appspot.com",
  messagingSenderId: "123456789",
  appId: "1:123456789:web:abcdef123456"
};
```

Save the file. That's it — both `confirmation-web-invitation.html` and
`rsvp-responses.html` read from this same file.

## Step 8: Upload and test

1. Upload the whole folder (all files, including `firebase-config.js`)
   to wherever you're hosting the invitation site.
2. Open the invitation, submit a test RSVP.
3. Open `rsvp-responses.html` — you'll be asked to log in. Use the
   username (just `host1`, not the `@lb-rsvp-host.local` part) and
   password you created in Step 5.
4. After logging in, you should see a green "Connected" badge and your
   test RSVP in the table.
5. Try **Manage Users** to add a second host login, if you'd like one.
6. Delete the test entry using the trash icon.
7. Use "Sign out" at the top of the dashboard when you're done.

## Notes

- Everything here fits comfortably in Firebase's free tier for an
  event like this.
- If `firebase-config.js` still has the placeholder values, both pages
  automatically fall back to local browser storage and the dashboard
  skips the login screen — since there's no real backend yet to check
  a password against.
- Once the backend is connected, only people who log in with an
  account you created in Step 5 can view or delete RSVP responses.
- You can still share the invitation link freely — guests never need
  to log in to submit an RSVP.
- **Security note on "Manage Users":** the "Manage Users" panel is
  only shown in the interface after you've logged in, but the
  underlying account-creation feature isn't restricted at the
  database level the way viewing/deleting RSVPs is. In practice this
  means it's protected from casual guests but not from someone
  deliberately digging through the page's code. That's a reasonable
  trade-off for a personal event site like this, but don't treat it as
  bank-grade security — don't reuse a sensitive password for these
  logins.
