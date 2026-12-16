# Add social media services and monthly offers

## Recommended integration

Keep the existing three equal cards in **What We Do**, then add a wide **Social Media Management** panel directly beneath them. This keeps the current visual rhythm while giving the new service enough space for its prices.

The panel will use Nafloniya’s black, antique-gold and ivory styling, with a soft gold glow, fine borders and restrained interactive movement. It will not reuse the PDF’s green design, contact details, QR code or portfolio link.

## Changes

### 1. Expand Content & Motion

Update the existing **Content & Motion** description to cover all three production choices the user requested:

- Videos filmed with a mobile phone.
- Videos filmed with a professional camera.
- Cinematic 3D video generation.

Describe these as options based on each client’s preference, without adding unconfirmed production claims.

### 2. Add Social Media Management to What We Do

Add a full-width panel below the three existing service cards with:

- A clear **Social Media Management** heading.
- Copy explaining that Nafloniya can manage the client’s social media platforms and create content for them.
- Phone, camera and 3D-content visual cues connecting the service to Content & Motion.
- Gold hover and focus treatments matching the existing service cards.

### 3. Add the two monthly prices as a separate offer

Place two compact price cards inside the Social Media Management panel:

| Offer | Price | Capture preference |
| --- | --- | --- |
| Golden Social Media Offer | **50,000 ETB / month** | Mobile phone |
| Premium Social Media Offer | **70,000 ETB / month** | Professional camera |

Use only the prices and phone/camera distinction from the attached proposal. Do not copy its video counts, photo counts, named manager, email address, phone number, QR code or external link. Add a small **VAT not included** note beneath the two prices because the attached proposal applies it to both.

Clearly label these as monthly social-media offers so visitors do not confuse them with the one-time website packages.

### 4. Update website package video quantities

In the existing package staircase:

- Change **Golden** from **2 promotional videos with 3D cinematic motion** to **4 promotional videos with 3D cinematic motion**.
- Change **Premium** from **4 promotional videos with 3D cinematic motion** to **6 promotional videos with 3D cinematic motion**.

Keep Basic, Classic, all current package prices and the existing payment schedule unchanged.

### 5. Connect both social offers to the contact form

Give each monthly offer its own selection button. Selecting it will:

- Scroll smoothly to **Get in Touch**.
- Fill **What do you want from Nafloniya?** with the selected offer name and capture preference.
- Reuse the existing contact-form submission and success/failure notification flow.

Also update the field’s example text so visitors can see that social media management is now available.

## Verification

- Check the What We Do panel at desktop and mobile sizes, including both prices and all three content-production options.
- Confirm Golden shows 4 promotional videos and Premium shows 6.
- Click both social-offer buttons and verify the correct contact-form prefill and scrolling.
- Confirm Basic 40,000 ETB, Classic 75,000 ETB, Golden 100,000 ETB and Premium 150,000 ETB remain unchanged.
- Confirm the ended Meskel promotion does not return.
- Check the latest build result and browser console for errors.

## Technical details

All changes will remain in the existing one-page React presentation and package data in `src/routes/index.tsx`, with shared styling in `src/styles.css` only if the current design utilities cannot express the new panel. No database, schema, new page, PDF embed or external integration is needed.