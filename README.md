# CalorieMate

## 📱 Download Android APK

[Download CalorieMate for Android](https://expo.dev/artifacts/eas/n3TqubSZbyumD1-w83m1WJ3CGo6hW6e7-d3ZzMX3NVg.apk)

The application can be installed directly on an Android device.
Expo Go is not required.

CalorieMate is a React Native nutrition diary built for the SoftUni React Native exam. It uses Expo SDK 58, Firebase Authentication and Cloud Firestore.

## Run from source

Use Node.js 22 LTS, npm, an internet connection and an Android phone with a compatible Expo Go installation. Run these commands from the repository root, next to `package.json`.

```sh
npm ci
npm start
```

Connect the phone and computer to the same Wi-Fi network. Open Expo Go and scan the QR code printed by Expo. If the bundle is stale, stop the server and run `npx expo start -c`.

The app uses the Firebase client configuration in `src/api/firebase.js`. For the configured project, register a fresh test account inside the app. Use an inbox you control to test password recovery. No administrator credentials are needed. A separate Firebase deployment needs Email/Password authentication, Firestore, a populated `foods` collection and access rules restricting each user's profile and entries to their account.

## Functional Guide

### 1. Project overview

**Application name** — CalorieMate  
**Category** — Fitness and nutrition

CalorieMate helps users track meals against a daily calorie goal. Users enter a portion in grams, review the calculated calories and compare their daily totals over seven days.

### 2. User access and permissions

Guests can register, log in or request a password reset. A signed-in user completes the profile setup before entering the main tabs. Users can browse the food catalog, manage today's diary entries, review earlier days and edit their profile. The diary treats past days as read-only and prevents navigation into the future.

### 3. Authentication and session handling

1. On startup, the app waits for Firebase Authentication to report the current user through `onAuthStateChanged`.
2. Without a session, the app displays Login. Select Register to create an account. For password recovery, choose **Forgot Password?**, enter the account email and tap **Send Reset Link**. Follow the link in the email and sign in with the new password.
3. After sign-in or registration, the app loads the user's Firestore profile. New users complete About You, Goal and Activity. Returning users with completed profiles go directly to the main tabs.
4. Firebase uses React Native persistence backed by AsyncStorage to restore the session after a restart. Choose **Logout** in Profile to sign out and return to the authentication screens.

### 4. Navigation structure

The root navigator renders the authentication stack, onboarding stack or main tab navigator according to the session and profile state. The signed-out navigation tree excludes the internal screens.

| Tab | Screens and actions |
| --- | --- |
| Home | Review the daily goal, consumed calories and remaining calories. |
| Diary | Select a date, pull down to refresh, add food or open an entry to edit or delete it. |
| Meals | Search by name, filter by category and open a food to review portions and nutrients. |
| Progress | Compare the last seven days and review tracked days. |
| Profile | Edit personal information, manage a local photo or log out. |

Home, Diary and Meals contain native stack navigators. Diary includes separate add, detail and edit screens. Meals contains the catalog and its detail screen.

### 5. List to details

- **Diary** groups entries by meal. Tapping an entry passes `entryId` to FoodDetails. The screen fetches the document for the current user. EditFood receives the same ID. The plus button passes `mealType` to AddFood.
- **Meals** displays a searchable list of catalog foods. Tapping a row passes the selected `food` object to CatalogFoodDetails. Enter grams or select a preset, choose a meal and tap **Add to Diary** to log the portion for today.

### 6. Data source and backend

The app uses a real Firebase backend. Firestore stores the shared catalog in `foods`, profiles in `users/{uid}` and personal entries in `users/{uid}/foodEntries/{entryId}`. The app queries entries by local calendar date. Progress aggregates seven days of entries.

### 7. Data operations

| Operation | How to test |
| --- | --- |
| Read | Open Diary and pull down to reload the selected day from Firestore. Open Meals to load the catalog. |
| Create | In today's Diary, tap the plus button beside Breakfast. Enter a name, grams and kcal per 100 g. Tap **Save food**. |
| Update | Open today's saved entry, choose Edit, change the quantity and save. Check the revised calories in Diary and Home. |
| Delete | Open today's entry, choose Delete and confirm. Return to Diary to verify removal. |

Firestore operations use `getDocs`, `getDoc`, `addDoc`, `updateDoc` and `deleteDoc`. Diary and Home reload when focused. Progress recalculates its overview when opened.

### 8. Forms and validation

Forms cover registration, login, password recovery, three onboarding steps, profile editing, manual food creation, entry editing and catalog portion selection.

| Field | Validation |
| --- | --- |
| Registration password | Required, at least six characters and must match the confirmation. |
| Age during onboarding | Required integer from 18 to 120. |
| Height and weight during onboarding | Height from 100 to 250 cm and weight from 30 to 350 kg. |
| Manual food entry | A nonblank name, a positive finite quantity and 0–900 kcal per 100 g are required. |
| Catalog portion | A positive quantity and a meal selection are required. |

### 9. Input and keyboard handling

Selectable cards capture goals and activity levels. Diary date arrows move one day at a time. Portion presets and meal buttons reduce typing. Authentication and food-entry forms use keyboard-aware layouts. Onboarding uses safe-area insets, and the app configures the status bar.

### 10. Native device features

In **Profile**, tap the avatar and choose **Take Photo** or **Choose from Gallery**. Grant camera access when prompted. On Android, camera capture skips the crop editor. Gallery selection supports cropping. Cancel leaves the previous avatar in place.

The app resizes the image and stores a JPEG thumbnail locally under a key specific to the Firebase user ID. Reopen Profile on the same device to verify persistence. Photos do not sync across devices. **Remove Photo** deletes the saved avatar and leaves the original gallery image intact.

### 11. Typical user flow

1. Register and complete onboarding. For a test profile, try age 30, male, 180 cm, 80 kg, Maintain weight and the sedentary activity level.
2. Note the consumed total on Home. Add a test breakfast of 150 g at 100 kcal per 100 g. The total should increase by 150 kcal.
3. Change the quantity to 200 g. The entry should now show 200 kcal. Review Progress and return to Diary.
4. Delete the test entry. Confirm that Home returns to its original total. Add a food from Meals to try the catalog workflow.
5. Set a profile photo, close and reopen the app, then check the session and avatar. Log out to verify that the main tabs disappear.

### 12. Error and edge case handling

- Invalid login credentials trigger an alert. Password recovery uses the same confirmation for registered and unknown addresses.
- Diary shows loading and error states. Pull down to retry. Meals distinguishes an empty catalog from a search with no matches.
- Missing diary entries display an error. Historical entries have no edit or delete controls.
- If the profile cannot load, the app asks the user to restart. If a calorie goal cannot be calculated, Home displays **Individual goal required**.
- A denied camera request offers a shortcut to Settings. Users can also select a gallery image.

