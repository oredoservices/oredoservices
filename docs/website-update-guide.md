# Website Update Guide: Plumbing, Electricity, Carpentry and Cleaning

This guide lists every change the website needs so it matches the apps after the `plumbing_service` and `register_with_mail_and_password` branches: the new services, email or Google sign-in instead of phone and SMS code, phone numbers reviewed by the team, and the new Google Play package IDs. It gives the exact English and Arabic text to paste.

| | |
|---|---|
| Website repo | `D:/ahmed/work/web/oredoservices` |
| Public site | https://oredoservices.github.io/oredoservices/ |
| Pages | `index.html` (root, same content as the Arabic home), `en/index.html`, `ar/index.html`, `en/privacy.html`, `ar/privacy.html`, `en/terms.html`, `ar/terms.html` |
| Policy wording source | `docs/privacy-policy.md` in this repo (sections "Website text for changes 19 to 24" and "Website text for changes 25 to 29" and "Website text for change 30") |
| Marketing facts | `docs/marketing/oredo-business-overview.md` in this repo |

Rules for every edit:

- Change the English and Arabic page together. When you change `ar/index.html`, make the same change in the root `index.html`. The root page is the Arabic home with paths adjusted for the root folder (`assets/...` instead of `../assets/...`, and `ar/privacy.html`, `ar/terms.html` for the legal links).
- The home pages use Egyptian Arabic. The privacy and terms pages use formal Arabic.
- Keep the privacy policy at **Version 1**. The apps are not launched yet, so changes before launch are folded into version 1.
- Use the app names exactly: **Oredo Services / خدمات أوريدو** and **Oredo Pro / أوريدو برو**. In English, the delivery pro is a **pilot**.

---

## 0. What changed in the apps

| Area | Before | Now |
|---|---|---|
| Live services | Delivery only (cleaning and plumbing "coming soon") | **Delivery, plumbing, electrical work, carpentry and cleaning** |
| Plumbing, electrical and carpentry requests | Not available | Choose maintenance, installation or finishing, write a description (required), add optional photos, pick a saved address. No price in the app: it is agreed after the inspection |
| Cleaning requests | Not available | Choose the place (apartment, villa / duplex, office / shop, building stairs), the cleaning type and the details, who brings supplies, optional notes and photos. Price agreed after the inspection |
| Choosing a pro | Offers with prices (delivery) | Delivery keeps offers. For on-site jobs, pros apply and the client opens each pro's profile (rating, member since, and for plumbing, electrical work and carpentry, a bio and previous-work photos) and chooses |
| Pro documents | National ID, criminal record, vehicle licence and plate number | National ID for every pro. Criminal record only for services that require it. Vehicle **type only** for delivery (no licence, no plate). Previous work (2 to 6 photos) for plumbing, electrical work and carpentry. Cleaners need the ID only |
| Pro availability | Delivery pros share location while online | Unchanged for delivery. Plumbers, electricians, carpenters and cleaners only switch Available / Unavailable, and the app never takes their location |
| Pro cancels after assignment | Order cancelled | The order goes back to the other pros automatically, never to the same pro again |
| Finding a service | Home list | Home grid with "View all services", and a services page with search |
| Notifications | "The service provider…" | Named by the job: pilot, plumber, electrician, carpenter, cleaner |
| Sign-in | Phone number with a one-time SMS code | **Email and password, or "Continue with Google".** No SMS code |
| Phone number | Verified by SMS at sign-in | Not used to sign in. Added in the app and reviewed by the team: clients before their first order, pros as the first verification step. Changing it pauses new orders until the new number is reviewed |
| App integrity | Firebase App Check (Play Integrity) | Removed |
| Google Play package IDs | `com.oredo.app.client`, `com.oredo.app.pro` | `com.oredo.services.client`, `com.oredo.services.pro` (new store listings) |

---

## 1. Google Play links

The package IDs changed, so these are **new store listings**. Every Google Play link on the site must use the new IDs:

| App | Old ID (do not use) | New Google Play link |
|---|---|---|
| Oredo Services (client) | `com.oredo.app.client` | https://play.google.com/store/apps/details?id=com.oredo.services.client |
| Oredo Pro (pro) | `com.oredo.app.pro` | https://play.google.com/store/apps/details?id=com.oredo.services.pro |

To change (they currently use the old IDs). In each one, replace `com.oredo.app.client` with `com.oredo.services.client` and `com.oredo.app.pro` with `com.oredo.services.pro`:

- The two "Download the app on Google Play" badges in the `#download` section of `index.html`, `en/index.html` and `ar/index.html`.
- The `"url"` of both `MobileApplication` entries in the JSON-LD block of the same three pages.
- The footer links in `index.html`, `en/index.html`, `ar/index.html`, `en/terms.html` and `ar/terms.html`.

To add:

- In the footer "Apps" / "التطبيقات" column of all seven pages, add two links under the existing ones. On the privacy and terms pages the in-page links (`#client`, `#pro`) do not exist, so point them to `index.html#client` and `index.html#pro` there.

English:

```html
<li><a href="https://play.google.com/store/apps/details?id=com.oredo.services.client" target="_blank" rel="noopener">Get Oredo Services on Google Play</a></li>
<li><a href="https://play.google.com/store/apps/details?id=com.oredo.services.pro" target="_blank" rel="noopener">Get Oredo Pro on Google Play</a></li>
```

Arabic:

```html
<li><a href="https://play.google.com/store/apps/details?id=com.oredo.services.client" target="_blank" rel="noopener">حمّل خدمات أوريدو من جوجل بلاي</a></li>
<li><a href="https://play.google.com/store/apps/details?id=com.oredo.services.pro" target="_blank" rel="noopener">حمّل أوريدو برو من جوجل بلاي</a></li>
```

> The links return "not found" until both apps are published on Google Play. Publish the website changes on the same day as the apps, or keep the site's current wording until then.

---

## 2. Home page (`index.html`, `en/index.html`, `ar/index.html`)

### 2.1 Head: title, description, social cards, JSON-LD

| Field | English | Arabic |
|---|---|---|
| `<title>` and `og:title` | Oredo Services: delivery, plumbing, electrical work, carpentry and cleaning in Shebin El Qanater | خدمات أوريدو: توصيل وسباكة وكهرباء ونجارة وتنظيف في شبين القناطر |
| `meta description` | Order from any shop at your price, or ask for a plumber, an electrician, a carpenter or a cleaner in Shebin El Qanater. Pros nearby respond, you choose. Get Oredo Services on Google Play. | اطلب من أي محل بسعرك، أو اطلب سباك أو فني كهرباء أو نجار أو عامل نظافة في شبين القناطر. مقدمو الخدمة القريبين بيردوا عليك وإنت تختار. حمّل خدمات أوريدو من جوجل بلاي. |
| `og:description` | Delivery at your price, plus plumbers, electricians, carpenters and cleaners near you. You choose who does the job. | توصيل بسعرك، وكمان سباكين وفنيين كهرباء ونجارين وعمال نظافة قريبين منك. إنت اللي بتختار. |
| JSON-LD client `description` | Delivery at your price, and plumbing, electrical, carpentry and cleaning requests in Shebin El Qanater. Pros nearby respond and you choose. | Same text in Arabic as `og:description` |
| JSON-LD pro `description` | Delivery, plumbing, electrical, carpentry and cleaning requests in Shebin El Qanater for independent pros. Work on your own hours. | طلبات توصيل وسباكة وكهرباء ونجارة وتنظيف في شبين القناطر لمقدمي الخدمة المستقلين. اشتغل في الوقت اللي يناسبك. |

Also update `og:image:alt` to the new title. The share images (`assets/images/share/oredo-service-share-*.jpg`) show delivery only. Replace them when new images are ready.

### 2.2 Hero

The hero stays focused on delivery at your price (it is the strongest message). Change only the lead so the other services appear.

- Eyebrow: keep.
- Title: keep.
- Lead, English: `Name your price, and pros nearby send offers. Say what you need from any shop and what you want to pay, compare the offers, pick one and pay cash. Need a plumber, an electrician, a carpenter or a cleaner? Describe the job and choose who does it.`
- Lead, Arabic: `إنت اللي بتحدد السعر، والعروض بتجيلك. قول محتاج إيه من أي محل وعايز تدفع كام، قارن العروض، اختار، وادفع كاش. محتاج سباك أو فني كهرباء أو نجار أو عامل نظافة؟ اوصف الشغل واختار مين ينفذه.`

### 2.3 Promises strip

Second card ("Documents reviewed first") is no longer true for every pro: the criminal record is required only for some services.

- English: title `Documents reviewed first`, text `Every pro's documents are reviewed before their first order, including their national ID.`
- Arabic: title `المستندات بتتراجع الأول`, text `مستندات كل مقدم خدمة بتتراجع قبل أول طلب، ومنها البطاقة.`

### 2.4 Services and areas (`#services`)

- Heading, English: `Five services. Close to home.`
- Heading, Arabic: `خمس خدمات. وقريبة منك.`
- Paragraph, English: `Delivery from any shop, plus plumbers, electricians, carpenters and cleaners, in Shebin El Qanater. More services and cities will follow.`
- Paragraph, Arabic: `توصيل من أي محل، وكمان سباكين وفنيين كهرباء ونجارين وعمال نظافة، في شبين القناطر. وبعدها خدمات ومدن تانية.`

Service chips (remove the "Coming soon" tags from cleaning and plumbing, add electrical work and carpentry):

| English | Arabic | Tag |
|---|---|---|
| Delivery | توصيل طلبات | none |
| Plumbing | سباكة | none |
| Electrical work | كهرباء | none |
| Carpentry | نجارة | none |
| Cleaning | تنظيف | none |
| More on the way | وخدمات تانية في الطريق | keep as the last chip |

The electrical chip needs an icon. A simple lightning bolt in the same 24×24 stroke style as the others works: `<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>`. The carpentry chip uses a hammer in the same style: `<path d="m15 12-8.37 8.37a2.12 2.12 0 1 1-3-3L12 9"/><path d="m18 15 4-4"/><path d="m21.5 11.5-1.91-1.91A2 2 0 0 1 19 8.17V7l-2.26-1.13a6 6 0 0 0-2.98-.87H11.5l.92.82A6.18 6.18 0 0 1 14.5 10.4V12l2 2h1.17a2 2 0 0 1 1.42.59L21 16.5"/>`.

- Note under the chips, English: `All five services are live. The app only shows what is available in your area.`
- Note under the chips, Arabic: `الخمس خدمات شغالين دلوقتي، والتطبيق بيعرضلك المتاح في منطقتك بس.`

### 2.5 Client section (`#client`)

Intro paragraph:

- English: `Get anything delivered from any shop in Shebin El Qanater, or book a plumber, an electrician, a carpenter or a cleaner for your home, office or building.`
- Arabic: `اطلب أي حاجة من أي محل في شبين القناطر، أو اطلب سباك أو فني كهرباء أو نجار أو عامل نظافة لبيتك أو مكتبك أو عمارتك.`

Feature list, replace with:

| English | Arabic |
|---|---|
| Save your places on the map once, reuse them every time | احفظ أماكنك على الخريطة مرة واحدة، واستخدمها كل مرة |
| Several shops in one delivery order | أكتر من محل في طلب توصيل واحد |
| Compare delivery offers by price and rating | قارن عروض التوصيل بالسعر والتقييم |
| See a pro's rating and previous work before you choose | شوف تقييم مقدم الخدمة وسابقة أعماله قبل ما تختار |
| Describe the job and add photos if you like | اوصف الشغل وضيف صور لو حابب |
| Chat in the app or call your pro directly | كلم مقدم الخدمة شات أو مكالمة من جوه التطبيق |
| Pay in cash, no card needed | ادفع كاش، من غير كارت |
| Rate every order to keep quality high | قيّم كل طلب عشان الجودة تفضل عالية |

Step 1 currently says "Sign up with your phone … one-time SMS code". Replace it:

- Step 1 title, English: `Sign up with your email or Google`
- Step 1 text, English: `Sign up with your email and a password, or continue with Google in one tap, and complete your profile in under a minute.`
- Step 1 title, Arabic: `سجّل بإيميلك أو بحساب جوجل`
- Step 1 text, Arabic: `سجّل بإيميلك وكلمة سر، أو كمّل بحساب جوجل بضغطة واحدة، وكمّل بياناتك في أقل من دقيقة.`

Add one sentence at the end of the step where the client sends the order (or as a small note under the steps):

- English: `Before your first order, add your phone number so your pro can reach you. Our team reviews it once.`
- Arabic: `قبل أول طلب، ضيف رقم موبايلك عشان مقدم الخدمة يقدر يتواصل معاك. فريقنا بيراجعه مرة واحدة.`

Steps: keep the six existing steps for delivery, then add a short block under them titled **"Plumbing, electrical work, carpentry and cleaning"** / **"السباكة والكهرباء والنجارة والتنظيف"** with three steps:

| # | English | Arabic |
|---|---|---|
| 1 | **Describe the job.** Pick the type (for example maintenance, installation or finishing, or the place to clean), write what you need and add photos if you like. | **اوصف الشغل.** اختار النوع (صيانة أو تأسيس أو تشطيب، أو المكان اللي محتاج يتنضف)، واكتب اللي محتاجه، وضيف صور لو حابب. |
| 2 | **Choose your pro.** Pros in your area apply. Open each profile, check the rating and previous work, and pick one. | **اختار مقدم الخدمة.** مقدمو الخدمة في منطقتك بيتقدموا. افتح بروفايل كل واحد، شوف تقييمه وسابقة أعماله، واختار. |
| 3 | **Agree on the price.** The pro comes for the inspection, and you agree on the price together. | **اتفقوا على السعر.** مقدم الخدمة بييجي يعاين، وتتفقوا على السعر مع بعض. |

### 2.6 Pro section (`#pro`)

Intro paragraph:

- English: `Oredo Pro brings you delivery, plumbing, electrical, carpentry and cleaning requests from clients in the parts of Shebin El Qanater you choose. Work on your own hours and get paid in cash, with no commission during launch.`
- Arabic: `أوريدو برو بيوصلك طلبات توصيل وسباكة وكهرباء ونجارة وتنظيف من العملاء في مناطق شبين القناطر اللي تختارها. اشتغل في الوقت اللي يناسبك، وخد فلوسك كاش، ومن غير عمولة في فترة الإطلاق.`

Feature list, change these two items:

| Old | New, English | New, Arabic |
|---|---|---|
| Accept the client's price or propose yours | Delivery: accept the client's price or propose yours. Other services: apply and agree on the price with the client | التوصيل: اقبل سعر العميل أو اقترح سعرك. باقي الخدمات: قدم على الطلب واتفق على السعر مع العميل |
| No shifts: go online whenever it suits you | No shifts: switch to available whenever it suits you | من غير شيفتات: خليك متاح في الوقت اللي يناسبك |

Add one item:

- English: `Plumbers, electricians and carpenters: show your previous work to win more clients`
- Arabic: `السباك وفني الكهرباء والنجار: اعرض سابقة أعمالك وكسب عملاء أكتر`

Steps, change step 1, step 2 and step 3:

- Step 1 title, English: `Sign up with your email or Google`
- Step 1 text, English: `Download Oredo Pro, sign up with your email or Google, add your phone number for our team to review, and complete your profile with a clear photo of yourself.`
- Step 1 title, Arabic: `سجّل بإيميلك أو بحساب جوجل`
- Step 1 text, Arabic: `نزّل أوريدو برو، وسجّل بإيميلك أو بحساب جوجل، وضيف رقم موبايلك عشان فريقنا يراجعه، وكمّل بياناتك بصورة شخصية واضحة.`

- Step 2, English: `Choose your service and areas. Pick delivery, plumbing, electrical work, carpentry or cleaning, and the parts of Shebin El Qanater you want requests from.`
- Step 2, Arabic: `اختار خدمتك ومناطقك. توصيل أو سباكة أو كهرباء أو نجارة أو تنظيف، والمناطق اللي عايز توصلك منها طلبات في شبين القناطر.`
- Step 3, English: `Upload your documents. Your national ID (front and back) for every service. Delivery: the criminal record certificate and your vehicle type (motorcycle, tuk-tuk or bicycle). Plumbing, electrical work and carpentry: 2 to 6 photos of your previous work and a short bio if you like. Cleaning: the ID is enough.`
- Step 3, Arabic: `ارفع مستنداتك. البطاقة (وش وضهر) لكل الخدمات. التوصيل: الفيش الجنائي ونوع المركبة (موتوسيكل أو توكتوك أو عجلة). السباكة والكهرباء والنجارة: من 2 لـ 6 صور لسابقة أعمالك ونبذة عنك لو حابب. التنظيف: البطاقة كفاية.`

> Step 3 currently says "add your vehicle licence and plate number". The app no longer collects them, so this line must change.

Step 5 ("Send your offers"), English: `Get requests. New requests near you arrive as notifications. Delivery: accept the client's price or propose yours. Other services: apply, and the client chooses.`
Step 5, Arabic: `استقبل الطلبات. الطلبات الجديدة اللي حواليك بتوصلك إشعار. التوصيل: اقبل سعر العميل أو اقترح سعرك. باقي الخدمات: قدم على الطلب، والعميل بيختار.`

### 2.7 Trust section (`#trust`)

"Checked documents" card:

- English: `Pros can't receive orders until their documents are reviewed and approved, starting with their national ID.`
- Arabic: `مقدم الخدمة مش بيستقبل طلبات غير لما مستنداته تتراجع ويتوافق عليها، وأولها البطاقة.`

Add a fifth card:

- English: title `No order left behind`, text `If a pro cancels after being assigned, your request goes back to the other pros automatically. You don't need to order again.`
- Arabic: title `مفيش طلب بيضيع`, text `لو مقدم الخدمة ألغى بعد ما اتعين، طلبك بيرجع لمقدمي الخدمة التانيين تلقائي، ومش محتاج تطلب تاني.`

### 2.8 Download section (`#download`)

- Client card, English: `For anyone in Shebin El Qanater who wants something delivered at their price, or needs a plumber, an electrician, a carpenter or a cleaner.`
- Client card, Arabic: `لأي حد في شبين القناطر عايز يطلب حاجة بسعره، أو محتاج سباك أو فني كهرباء أو نجار أو عامل نظافة.`
- Pro card, English: `For delivery pilots, plumbers, electricians, carpenters and cleaners who want more work on their own hours.`
- Pro card, Arabic: `للطيارين والسباكين وفنيي الكهرباء والنجارين وعمال النظافة اللي عايزين شغل أكتر في الوقت اللي يناسبهم.`

### 2.9 Download sheet (`#app-sheet`)

A bottom sheet with both Google Play links slides up when a home page opens. It is a `<dialog>` at the end of `<body>`, opened by `assets/js/app-sheet.js`. Closing it (the ✕ button, a tap outside, Esc, or a store button) hides it for the rest of the browser tab session.

| Item | English | Arabic |
|---|---|---|
| Title | Get the Oredo apps | حمّل تطبيقات أوريدو |
| Line under the title | Free on Google Play. Pick the app that fits you, or both. | مجانًا على Google Play. اختار التطبيق اللي يناسبك، أو الاتنين. |
| Client app | **Oredo Services**, For clients | **خدمات أوريدو**، للعملاء |
| Pro app | **Oredo Pro**, For service providers | **أوريدو برو**، لمقدمي الخدمة |
| Store button | Get it on Google Play | حمّل من Google Play |

Show only the app name and who it is for. No description.

---

## 3. Privacy policy (`en/privacy.html`, `ar/privacy.html`)

Apply every item in **"Website text for changes 19 to 24"** and then **"Website text for changes 25 to 29"** and **"Website text for change 30"** in `docs/privacy-policy.md`. They give the full English and Arabic text for each bullet and table row. In short:

| Section | What to replace |
|---|---|
| 1 | Clients bullet: adds electrical work, carpentry and cleaning |
| 2, Client data | The "Plumbing requests" bullet becomes "On-site job requests" covering plumbing, electrical work, carpentry and cleaning, with the cleaning details and optional photos up to 6 |
| 2, Pro data | Verification documents (criminal record only where required), previous work (plumbing, electrical work and carpentry), availability (plumbers, electricians, carpenters and cleaners never share location), work activity (record of orders the pro cancelled) |
| 2, Device permissions | Location row and Camera / photos row |
| 3 | Two on-site job rows, a new "cancelled pros" row, and the support row (cancelling an order by the team) |
| 4 | "Pros an open request was sent to", "Clients choosing a pro", and "The team" bullets |
| 6 | "Deleted automatically" |
| 2, Account data (25, 26) | Email, password and Google account rows; the phone row moves down and says it is reviewed by the team, not used to sign in |
| 2, Automatic data and permissions (27, 28) | Remove the App Check / Play Integrity bullet and the "SMS code auto-fill" permission row |
| 3, 4, 5 (25, 26, 28) | Account security row (email or Google), new phone review row, "integrity signals" removed, Firebase list without app integrity, Section 5 sign-in and phone review bullets, app integrity bullet removed |
| 1, 2 (30) | Carpentry added to the clients bullet, on-site job requests (same request types as plumbing and electrical work), previous work, availability and the location row |
| 6, 7 (29) | Deleted identity: email, password or Google link; phone review record deleted; a new phone number is reviewed again |

Keep the header box at **Version 1**.

---

## 4. Terms and conditions (`en/terms.html`, `ar/terms.html`)

The terms still describe delivery only, and clause 3.1 asks for documents the app no longer collects. Suggested replacements in English. Write the Arabic in the same formal style as the rest of the Arabic terms page.

| Clause | Current | Suggested |
|---|---|---|
| 1.1 | "…clients who need a service (such as delivery)…" | `…clients who need a service (such as delivery, plumbing, electrical work, carpentry or cleaning)…` |
| 1.2 | "…not a delivery, transport or service company…" | Keep, and add "maintenance or cleaning": `…not a delivery, transport, maintenance, cleaning or service company…` |
| 3.1 | "national ID (front and back), criminal record certificate and, for services that need a vehicle, the vehicle licence and plate number" | `To receive orders, a pro must upload clear, genuine and valid documents: national ID (front and back) and any other document the chosen service requires, such as a criminal record certificate, the vehicle type for services that need a vehicle, or photos of previous work. Previous work must be the pro's own.` |
| 4.2 | Delivery obligations only (vehicle, items, receipt) | Start the list with `For delivery:` and add a second list: `For plumbing, electrical work, carpentry and cleaning: arrive at the agreed address, inspect the job before agreeing on a price, do the work safely and to a professional standard, and respect the client's home or premises.` |
| 5.1 | "Give an accurate address, location and order description" | Add `including accurate photos and details for on-site jobs` |
| 5.3 | "Pay the pro the agreed price and the cost of the purchased items on delivery." | `Pay the pro the agreed price: for delivery, plus the cost of the purchased items on delivery; for other services, when the job is done.` |
| 2.4 | "…keeping your phone and verification codes secure." | `You are responsible for all activity on your account and for keeping your password and the email or Google account you sign in with secure.` Arabic: `أنت مسؤول عن كل نشاط يتم على حسابك، وعن الحفاظ على سرية كلمة المرور وأمان البريد الإلكتروني أو حساب جوجل الذي تسجل به الدخول.` |
| New, after 2.4 | Phone number | `You must add a phone number that you own and can be reached on. The team reviews it before you can place or receive orders, and again if you change it. New orders are paused until the new number is approved.` |
| 7.1 | "agreed … through the offers in the app" | `For delivery, the price is agreed through the offers in the app. For plumbing, electrical work, carpentry and cleaning, there is no price in the app: the client and the pro agree on it after the inspection.` |
| New | Cancellation | `A pro may cancel an assigned order before it is completed. The order then goes back to other pros, and it is not offered again to the pro who cancelled. A client may cancel an on-site job until the pro is on the way. The team may cancel an order when there is a problem, and records the reason.` |

---

## 5. Checklist

- [ ] Home head tags and JSON-LD updated in `index.html`, `en/index.html`, `ar/index.html`
- [ ] Hero lead, promises, services, client, pro, trust and download sections updated in all three home pages
- [ ] "Coming soon" removed from plumbing and cleaning, electrical work and carpentry chips added
- [ ] "Vehicle licence and plate number" removed everywhere (home step 3, terms 3.1)
- [ ] Privacy policy changes 19 to 24 applied in both languages, still Version 1
- [ ] Privacy policy change 30 (carpentry) applied in both languages, still Version 1
- [ ] No "face to face", "in person", "وش لوش" or "وجهًا لوجه" in the price wording
- [ ] Download sheet shows only the app names and "For clients" / "For service providers"
- [ ] Privacy policy changes 25 to 29 applied in both languages (email / Google sign-in, phone review, no SMS, no App Check), still Version 1
- [ ] "Sign up with your phone" / "سجّل برقم موبايلك" and every SMS-code mention replaced (client step 1, pro step 1, terms 2.4)
- [ ] Every Google Play link uses `com.oredo.services.client` / `com.oredo.services.pro` (badges, JSON-LD, footers)
- [ ] Terms clauses updated in both languages
- [ ] Google Play links added to the footer of all seven pages
- [ ] Every page checked in Arabic (right to left) and English
- [ ] Site published only when both apps are live on Google Play
