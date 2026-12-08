# How to add an article to RUMA NEWS (from your phone)

Every article is one Markdown (.md) file in `src/content/articles`. No code changes are needed.

## Steps

1. On GitHub, open the repository, then `src` > `content` > `articles`.
2. Tap **Add file** > **Create new file**.
3. In the name box type the web address part of the article, in lowercase with hyphens, ending in `.md`.
   Example: `scholarship-scam-warning-signs.md` becomes `/news/scholarship-scam-warning-signs`.
4. Copy everything from `docs/article-template.md` and paste it into the big box.
5. Fill in the details at the top (between the two `---` lines), then write the article below them.
6. Change `draft: true` to `draft: false` when the article is ready. While `draft: true`, the article stays private.
7. Tap **Commit changes**. Netlify rebuilds the site in a minute or two and the article appears.

## Pictures

Upload the picture to `public/images/articles` (Add file > Upload files), then set
`image: "/images/articles/your-picture.jpg"` and describe it in `imageAlt`.
`imageAlt` is required whenever an image is set.

## Categories (use these exact words for `category`)

northern-nigeria-news, nigeria-general-news, education, scholarships, jobs-and-recruitment,
business-grants-and-opportunities, civil-servants-welfare-and-allowances,
government-circulars-and-policies, technology-and-digital-skills, entrepreneurship

## Verification labels (use these exact words for `verificationStatus`)

Officially Approved
Announced, Awaiting Implementation
Implementation in Progress
Payment Commenced
Payment Completed
Awaiting Official Confirmation

## Editorial rules

- Never invent news, circulars, allowance amounts, dates, scholarships or vacancies.
- Approved is not the same as paid. Use the verification label that matches the real stage.
- Add a source link for every government-related claim. If you cannot find an official source, use "Awaiting Official Confirmation".
- Write in your own words. Do not copy other publishers' articles.
- Set `updatedAt` whenever you change a published article.

## Special settings

- `featured: true` puts the article in the big top slot on the homepage (newest featured article wins).
- `recommended: true` lists it under "Recommended Reading" on the homepage.
- `sample: true` marks demonstration content. It is hidden from Google and left out of the sitemap.
- If the build fails after adding an article, the error in the Netlify deploy log names the file and the field to fix.
