Cosmetic Website Korea – Phase Log
This is the single source of truth for the project's progress. At the end of every phase, a new section is added at the bottom. If a new chat is started, paste this document's link first so the full context can be rebuilt.
1. Stable project facts
Item
Value
Goal
Korean e-commerce demo site modeled on bellamaru.com; handed over to a Korean client with a business licence later
Local folder
D:\Cosmetic website korea\cosmetic-website
GitHub
https://github.com/faysalclaude/cosmetic-website (branches: main, dev)
Hosting
Vercel (auto deploy from GitHub)
Stack
Next.js 16.4.6 (App Router, Turbopack), React, TypeScript, Tailwind CSS v4, next-intl, Zustand, Framer Motion, Lenis, Supabase (planned), PortOne V2 (planned)
Languages
Korean default at /, English at /en. Code, comments and DB are English
Owner's language
Bangla (often typed in Latin letters). Replies are written in Bangla
Dev machine
Windows, PowerShell, VS Code, Node 24, Git 2.55
Payments
Bank transfer, Toss Pay, Kakao Pay, Naver Pay via PortOne test mode now; client's keys at handover
Business info
Demo placeholders in src/lib/site.ts; the client supplies the real licence data at handover
Brand colour
Rose #c2557a is an assumption. The real Bellamaru colours could not be read from the site. All colours live as tokens in src/app/globals.css so one edit re-themes the site
Working rules
• Next.js 16 uses src/proxy.ts (not middleware.ts).
• Files with brackets need -LiteralPath in PowerShell, for example src\app\[locale].
• JSX files must end in .tsx.
• Code goes into VS Code files. Only commands go into the terminal.
• At the end of each phase: commit on dev, push, then append that phase to this log.
2. Roadmap v2 (replaces the phase list in the first workflow document)
Phase
Content
Status
0
Setup: Next.js, i18n (ko/en), GitHub, Vercel
Done
1
Design tokens, header, footer, cart drawer, home page
Done
1.5
Smooth scroll, reveal animation, scroll-driven video engine
Delivered, kept for the optional AI-video add-on
2
Template Showcase engine and Studio prototype: photo, background removal, auto animation, preview, approve
Done
3
Design v2: professional redesign with structure changes, brand colour care (Done in Phase 3)
Planned
4
Supabase, product catalogue, list and detail pages with showcase (Done)
Planned
5
Authentication, admin role, login logs, My Page, admin shell with Users and Login logs (Done)
Planned
6
Admin product management on the website (forms, image upload, Studio wired, approve); no Supabase dashboard use
Planned
7
Checkout, orders, PortOne payments
Planned
8
Admin orders view, blog, static pages, SEO, QA, launch
Planned
Optional
AI image-to-video add-on (external API, admin approval before publish)
Planned
Risk: the full scope is larger than seven working days. If time runs short, cut in this order: AI video add-on, Blog CRUD, Naver Pay, email notifications.
3. Phase 0 – Setup (Done)
What was done
• Created the Next.js project with TypeScript, Tailwind, ESLint, App Router and the src directory.
• Installed next-intl, zustand, zod, react-hook-form, @hookform/resolvers, @supabase/supabase-js, @supabase/ssr, lucide-react, clsx, plus prettier and its Tailwind plugin.
• i18n: src/i18n/routing.ts, navigation.ts, request.ts; src/proxy.ts handles locale routing; Korean is the default with no prefix, English uses /en.
• src/messages/ko.json and en.json hold all visible text.
• LanguageSwitcher component in src/components/layout.
• Folder skeleton: components/{ui,home,product,cart,admin,layout}, lib, store, types, docs, supabase.
• .env.example, .prettierrc; first push to GitHub; Vercel connected.
Problems met and their fixes (useful for later)
• PowerShell mkdir does not accept several paths; New-Item -ItemType Directory was used.
• LanguageSwitcher.ts contained JSX; renamed to .tsx.
• The old src/app/layout.tsx and page.tsx had to be deleted so only [locale] versions remain.
• The Tailwind error Unknown at rule: @theme was caused by a misnamed PostCSS file (postcss,config.mjs with a comma). The correct file is postcss.config.mjs using @tailwindcss/postcss.
4. Phase 1 – Design system, layout and Home (Done)
What was done
• globals.css: Tailwind v4 @theme colour tokens (brand, brand-dark, brand-soft, cream, ink, muted, line), container-page utility, Korean word-break (keep-all).
• Data and helpers: src/types/index.ts (Product, BlogPost, Localized), src/lib/products.ts (three demo products and three blog posts), src/lib/utils.ts (loc, formatKRW), src/lib/site.ts (logo text, marketplaces, demo business info), src/lib/use-mounted.ts.
• Cart: src/store/cart.ts (Zustand with persistence, selectors for count and subtotal).
• Layout components: AnnouncementBar, Header (search, cart badge, login link, language switcher, mobile menu), Footer (links, business info, newsletter), NewsletterForm, CartDrawer.
• Product components: ProductVisual (SVG bottle placeholder), ProductCard.
• Home sections: HeroSlider, FeaturedProducts, WhereToBuy, BlogPreview.
• Route structure: src/app/[locale]/layout.tsx (html, fonts, i18n provider) and src/app/[locale]/(shop)/layout.tsx (announcement bar, header, footer, cart drawer) with (shop)/page.tsx as Home.
• Links to /product-list, /blog, /login, /cart-list and similar still return 404 until their phases.
Problem met: the shop layout code was pasted into [locale]/layout.tsx, causing a duplicate default export. The two layouts are different files.
5. Phase 1.5 – Motion foundation (Delivered)
What was delivered
• Pretendard variable font via CSS import; Noto Sans KR removed from the root layout.
• SmoothScroll (Lenis) mounted in the shop layout; respects reduced-motion.
• Reveal component (Framer Motion) used on the featured products.
• src/components/story/ScrollStory.tsx: a sticky section that scrubs an MP4 with scroll and fades text chapters; StorySection.tsx wires demo copy. It expects public/videos/demo-story.mp4.
Decision: the video scrub engine stays for the optional AI-video add-on. Phase 2 replaces it on the home page with the template showcase.
6. Phase 2 – Template Showcase and Studio prototype (Done)
Requirement from the owner: an admin uploads one product photo. The system removes the background, builds a ready animation from a template, and the admin approves it before it appears on the site. The AI-video route is a later add-on.
Design decisions
• Background removal runs in the admin's browser using @imgly/background-removal. There is no server cost and no image leaves the device.
• Licence flag: that library is AGPL-3.0, with a commercial licence sold by IMG.LY. It is acceptable for the demo. Before the client goes live, either buy the commercial licence or swap the provider (for example a paid background-removal API). The code isolates this in src/lib/bg-removal.ts so the swap touches one file.
• The animation colours come from the product photo: the dominant colour is extracted and turned into a palette (accent, soft, deep).
• One ShowcaseStage drives the visuals from a progress value. On the storefront the value follows scroll. In the Studio preview it loops on a timer.
• Approval is stored in localStorage for now (prototype only). Phase 7 replaces this with Supabase storage, an approved flag, and admin-only access.
Status: Done. The owner tested it and pushed it to GitHub.
What was built
• src/lib/bg-removal.ts has two modes. Studio mode is our own code: it takes the background colour from the four corners, flood-fills from the border, softens the edge and crops. It needs no AI, no API and no licence. AI mode uses @imgly/background-removal for complex backgrounds (AGPL, see the licence flag above).
• src/lib/palette.ts extracts the product's dominant colour and derives accent, soft and deep.
• src/lib/showcase-store.ts keeps approved showcases in localStorage (prototype only, newest five, roughly 5 MB limit).
• src/components/showcase/: ShowcaseStage (glow, ripple rings, particles, floating product, chapters, final button, all driven by one progress value), ScrollShowcase (storefront, scroll-driven), PreviewShowcase (Studio, timer-driven), HomeShowcase, copy.ts (default Korean and English chapter text).
• /studio page: upload, Studio or AI mode, tolerance slider with live re-run, checkerboard preview, detected colours, product name, approve button. It has no login yet.
• Home page now uses HomeShowcase. ScrollStory and StorySection (video scrub) are kept but unused, for the optional AI-video add-on.
• Brand colours were measured from a Bellamaru screenshot and set as tokens: logo #a40c4c, accent #e81c68, button #e4305c, top bar #202428, soft pink #fcf0f4. The announcement bar is now dark and the logo is serif with wide letter spacing.
• Product List v2 at /product-list: category filter with counts, price range, sort, search chip (?q=), discount badges, wishlist heart, mobile filter toggle, empty state. Suspense wraps useSearchParams.
• Product type gained category (skinCare, hairCare, makeup) and area (localized, for example Face or Eyes). New src/store/wishlist.ts. ProductCard was redesigned. A ProductList block was added to both message files.
Problems met
• npm install failed with ERESOLVE because @imgly/background-removal@1.7.0 needs exactly onnxruntime-web@1.21.0.
• Module not found: framer-motion appeared because the Phase 1.5 install had not stuck. Fix: npm install framer-motion lenis.
Known limits
• Studio mode can cut away white parts of a white product shot on a white background; use the slider or AI mode.
• Approvals live in one browser only, and /studio is open to everyone, until Phase 7.
• Products are still hard-coded in src/lib/products.ts, so nobody can edit them without changing code. Phases 4 and 7 fix this (section 8).
7. Phase 3 – Design v2 and Product Detail (Done)
• Product Detail page /product/[slug] with gallery, price, discount, add to cart, ingredients and its own showcase section.
• Header with a two-row premium layout like the reference (centered logo, search row) and a floating cart tab on the right edge.
• Cart page /cart-list, and a pass over spacing, typography and motion across all pages.
• Brand rule: keep the raspberry and pink palette above; change structure freely.
Status: Done. The owner tested it and pushed it to GitHub.
What was built
• Product Detail page at src/app/[locale]/(shop)/product/[slug]/page.tsx with ProductDetailView: price and discount, highlights, how-to-use and shipping accordions, quantity picker, wishlist, trust strip, the product's own ScrollShowcase, related products.
• SEO on the detail page: generateStaticParams, generateMetadata (title, description, canonical, hreflang alternates, Open Graph) and Product JSON-LD with KRW price. The root layout got metadataBase and a title template.
• Header rebuilt in two rows like the reference: a large centred logo row (desktop) plus a sticky navigation row. Header returns a fragment on purpose so the nav row can stick.
• FloatingCartTab on the right edge, mounted in the shop layout.
• Cart page /cart-list (CartView) with line items, summary, and a free-shipping progress bar.
• siteConfig.shipping (demo: fee 3,000 KRW, free over 50,000 KRW) and shippingFor() in src/lib/utils.ts. The cart store add(product, qty) now accepts a quantity.
• Demo copy for highlights and how-to-use lived in src/lib/product-details.ts; Phase 4 moves it into the database.
• New message blocks: Product and CartPage (Korean and English).
Open items: /checkout, /login, /blog and the legal pages still return 404 until their phases.
8. Requirement: admin manages products without code (built in Phases 4 and 7)
The admin must be able to add, edit and remove products from the admin panel, with no code changes.
• Product fields: name (Korean and English), short and long description (both languages), category, area, price, compare-at price (discount is calculated), stock, active or hidden, New badge, slug.
• Images: upload several images per product to Supabase Storage; choose the main image; reorder.
• Showcase: the Studio becomes part of the product form: upload photo, background removal, colour detection, preview, then Approve. Only approved showcases are public.
• Categories: stored in a table, editable by the admin.
• Technical change this needs: move products from src/lib/products.ts into Supabase tables; ProductCard, the list, the detail page and the home page read from the database; admin-only routes use the admin role and row-level security.
• Translation: the admin types both Korean and English. Automatic translation would need an external service, so it is not included.
9. Phase 4 – Supabase and product catalogue (Done)
Goal: products come from a database instead of src/lib/products.ts, so the admin can later edit them (section 8).
Decisions
• Supabase project in the Seoul region (ap-northeast-2), free plan.
• Public read uses a cookie-less supabase-js client (src/lib/supabase/public.ts) so pages can be statically generated. Pages use export const revalidate = 60, so a database edit appears on the site within about a minute.
• Tables: categories, products (Korean and English columns, highlights arrays, how-to-use, price, compare_at, stock, tint, accent, is_new, is_active, sort_order), product_images, product_showcases (with an is_approved flag). A product-images storage bucket (public read).
• Row-level security is on for every table. Anonymous visitors can read only active products, their images, and approved showcases. There are no write policies yet, so only the Supabase dashboard or the service key can write. Admin write policies come with the profiles.role column in Phase 5 and the admin panel in Phase 7.
• Data layer: src/lib/data/products.ts (getProducts, getProductBySlug, getProductSlugs, wrapped in React cache) maps rows to the existing Product type, which gained images, highlights, howToUse and an optional showcase.
• ProductVisual now accepts a real image (next/image); next.config.ts allows *.supabase.co storage URLs.
• Cart and wishlist localStorage keys were bumped to -v2 because product ids changed from p1 style to UUIDs.
• The category list in the filter UI is still the three fixed ids (skinCare, hairCare, makeup); admin-editable categories arrive in Phase 7.
• Secrets: only the project URL and the publishable (anon) key go in .env.local and in Vercel. The service or secret key never goes into a NEXT_PUBLIC_ variable.
Status: Done. The owner tested it: the site reads products from Supabase and a price edit shows on the site.
What was built
• Supabase project in Seoul; tables categories, products, product_images, product_showcases; RLS (public read of active and approved rows only); product-images storage bucket; seed data for the three demo products.
• src/lib/supabase/public.ts (cookie-less read client, with a guard that rejects a dashboard link used as the URL), src/lib/data/products.ts (getProducts, getProductBySlug).
• Product type extended; ProductVisual renders real images; Home, Product List and Product Detail read from the database with revalidate = 60.
• Cart and wishlist storage keys bumped to -v2; src/lib/product-details.ts removed; products.ts keeps only the blog demo data.
Problems met
• Missing files (Reveal.tsx, supabase/public.ts, SmoothScroll.tsx) were found with a PowerShell existence check.
• The site received Supabase's dashboard HTML because NEXT_PUBLIC_SUPABASE_URL held the browser dashboard link. The correct value is https://<project-ref>.supabase.co. Vercel needs the same value, followed by a redeploy.
Owner requirement (important): the admin must never use the Supabase dashboard. Editing happens on a page of the website itself, and the site saves the input automatically. Table Editor is used only by the developer for testing.
10. Roadmap change after Phase 4
Because of the requirement above, admin product management moves earlier: Phase 5 is authentication plus admin role plus an admin shell; Phase 6 is the admin product manager on the website; Phase 7 is checkout, orders and payments; Phase 8 adds the admin orders view, blog, SEO, QA and launch. Section 8 describes the product manager requirements; it is now built in Phase 6.
11. Phase 5 – Authentication, admin role and admin shell (Done)
Goal: register, log in, log out, reset password, My Page, an admin role, and an admin area at /admin where the admin sees users and login information.
Decisions
• Supabase Auth with @supabase/ssr. src/proxy.ts now chains the next-intl middleware and a Supabase session refresh (only when an sb- cookie exists).
• A profiles table (id, email, full_name, phone, role) filled by a trigger on signup. RLS: a user reads and edits only their own row; an admin reads all. Column privileges let users update only full_name and phone, so nobody can promote themselves.
• An is_admin() security-definer function is used in policies.
• A login_logs table (user, email, success, reason, IP, user agent). Logs are written by server actions with the service-role (secret) key, which exists only in server code and in Vercel variables without the NEXT_PUBLIC_ prefix. Only admins can read the logs.
• Login and register are server actions, so the IP and device are captured on the server. After success the client does a full page load so the header shows the new state.
• The header learns the login state in the browser (useAuthUser), so storefront pages stay statically generated.
• Admin access is verified in the admin layout and again inside every admin page, because layouts are not re-run on soft navigation.
• Password-reset and signup emails return through /api/auth/callback, kept under /api so the locale middleware ignores it.
• Email confirmation is off for the demo. Turn it on, with Korean email templates, before the client goes live.
• The first admin is created by registering normally, then running one SQL update on the profile row.
Status: Done. The owner registered an account, promoted it to admin, and confirmed that the admin area shows users, product count and login attempts.
What was built
• Supabase clients: src/lib/supabase/browser.ts, server.ts (cookies), admin.ts (secret key, server-only).
• src/proxy.ts chains next-intl and the Supabase session refresh.
• src/lib/auth.ts (getCurrentProfile, requireAdmin), src/lib/validation/auth.ts (zod, error codes), src/lib/format.ts (Seoul time), src/lib/use-auth-user.ts (header state).
• src/lib/actions/auth.ts: loginAction (writes a login_logs row for success and failure, with IP and device), registerAction, forgotPasswordAction, updateProfileAction. src/app/api/auth/callback/route.ts handles email links.
• UI in src/components/auth/: AuthCard, Field, LoginForm, RegisterForm, ForgotPasswordForm, ResetPasswordForm, ProfileForm, LogoutButton, UserMenu (mounted in the header).
• Pages /login, /register, /forgot-password, /reset-password, /my-page (all noindex).
• Admin shell under src/app/[locale]/admin/: layout with sidebar (AdminNav), Dashboard (users, products, 24-hour login counts), Users, Login logs. Admin is checked in the layout and again in each page.
• Tables profiles and login_logs, the handle_new_user trigger, the is_admin() function, and column-level privileges (users can change only name and phone).
Problems met
• The auth.ts code was pasted into src/lib/utils.ts, so client components pulled in next/headers and the build failed. Fix: restore utils.ts (loc, formatKRW, shippingFor), create auth.ts separately, and scan imports with Select-String for supabase/server, supabase/admin, server-only.
• Missing SUPABASE_SERVICE_ROLE_KEY: the value is the Secret key (sb_secret_...) under Project Settings, API Keys. It goes in .env.local and in Vercel, never with a NEXT_PUBLIC_ prefix, and the dev server must be restarted.
• The first admin was created by registering, then running an SQL insert ... on conflict do update set role = 'admin' on the profile.
Notes
• Admin nav shows Products and Orders as "soon" until Phases 6 and 7.
• Vercel also needs SUPABASE_SERVICE_ROLE_KEY. Email confirmation is still off (demo).
12. Phase 6 – Admin Product Manager on the website (Done)
Goal: the admin adds, edits, hides and deletes products, uploads images and publishes the Studio animation from pages of the website. The Supabase dashboard is never used by the admin.
Delivered in two parts
• 6A: /admin/products list (hide or show, edit, delete), /admin/products/new and /admin/products/[id] forms with all text fields in Korean and English, category, price, compare-at price, stock, colours, NEW badge, visibility and sort order.
• 6B: image upload (several per product, main image, reorder, delete) and the Studio inside the product page: photo, background removal, colour detection, preview, approve or unpublish.
Decisions
• All writes are server actions that first call assertAdmin() (throws unless the caller is an admin), validate with zod, then write with the secret-key client. Validation messages are plain English because the admin UI is English.
• After every save the actions call revalidatePath("/", "layout"), so the storefront updates immediately instead of waiting for the 60-second cache.
• The slug is set on creation (suggested from the English name) and locked afterwards, because it is the public URL.
• Highlights are typed one per line. The database enforces compare_at >= price; the form shows a friendly message.
• Images (6B) go straight from the browser to Supabase Storage through signed upload URLs created by an admin-only server action. This avoids server request size limits. Images are shrunk in the browser first.
• Orders will keep a snapshot of the product name and price and a nullable product reference, so deleting a product never breaks old orders (Phase 7).
• The admin Orders page stays a placeholder until Phase 7, because orders do not exist before checkout.
Part 6A – Done. The owner confirmed that the product list, create, edit, hide, show and delete all work and that changes appear on the storefront at once.
What 6A built
• src/types/admin.ts, src/lib/validation/product.ts (zod, English messages), src/lib/data/admin-products.ts (getAdminProducts, getAdminProduct, getCategoryOptions, toFormValues), src/lib/actions/products.ts (create, update, toggle, delete; each starts with assertAdmin(); revalidatePath("/", "layout") after writes). assertAdmin() was added to src/lib/auth.ts.
• src/components/admin/ProductForm.tsx and ProductRowActions.tsx; pages /admin/products, /admin/products/new, /admin/products/[id]; Products enabled in AdminNav.
Lessons
• React 19 resets an uncontrolled form after an action, which would wipe typed values after a validation error. The form therefore submits manually with formAction(new FormData(form)) inside onSubmit.
• The edit page passes key={JSON.stringify(initial)} so the form remounts with fresh values after a save.
Part 6B – Done: real images and the Studio inside the product page
• Admin uploads several real photos on the edit page. Each photo is shrunk and converted to WebP in the browser, uploaded straight to Supabase Storage through a signed upload URL (admin-only server action), then registered in product_images. Limit: 8 images per product. Reorder, make main, delete (the storage file is removed too).
• Option "remove plain background" (on by default) uses the free Studio algorithm, so the product floats on the tinted card. The admin can switch it off.
• Colour matching: when the first image is uploaded, the product tint and accent are set from the photo automatically. A button repeats this for the current main image.
• The Studio runs inside the product page: photo, background removal (Studio or AI mode), detected colours (editable), live preview, then Save draft or Approve and publish. An approved showcase appears on the product page and on the Home page; it can be unpublished or removed.
• New files: src/lib/storage.ts, src/lib/image-utils.ts, src/lib/upload.ts, src/lib/actions/product-media.ts, src/components/admin/ProductImages.tsx, ProductStudio.tsx. palette.ts gained extractPaletteStrict. Deleting a product now also deletes its storage files.
6B verified by the owner: photos upload from the admin page, the background is removed, product colours follow the photo, and the Studio animation can be saved as a draft or approved and then appears on the storefront.
Bug found after 6B (Phase 3 leftover): the product page crashed with Cannot read properties of undefined (reading 'freeOver') because siteConfig.shipping was never added to src/lib/site.ts (Phase 3, Step 1). Fix: add shipping: { fee: 3000, freeOver: 50000 } to siteConfig. Lesson: when a step lists small edits to existing files, verify each one with Select-String.
Part 6C – Done: categories managed by the admin
• /admin/categories: add, rename (Korean and English), reorder and delete categories. A category that still has products cannot be deleted.
• The storefront filter and the card label read categories from the database, and /product-list?category=<id> shows only that category. SEO-friendly category pages are considered after that.
6C verified by the owner. Phase 6 is complete: the admin manages products, images, the Studio animation and categories entirely from the website.
What 6C built
• SQL: categories gained description_ko and description_en; ids were renamed to clean URLs (skin-care, hair-care, makeup) by inserting new rows, moving the products, and deleting the old rows.
• Admin: /admin/categories (CategoryManager: add, rename, describe, reorder, delete), src/lib/actions/categories.ts, getAdminCategories. A category that still has products cannot be deleted. The address (id) is chosen once and then locked. The product form no longer has Area fields; a product's card label now comes from its category name (products.ts embeds categories(name_ko, name_en)).
• Storefront: src/lib/data/categories.ts, /category/[id] pages with their own SEO metadata and static params, CategoryStrip on Home, a category list with counts in the product list sidebar (links, so every category has its own address), and the card and detail labels link to the category. Category is now a plain string type and CategoryInfo was added.
Lessons: the first CategoryManager draft contained a stray empty script block; the full file was re-sent and verified with Select-String. The category page and the product list share ProductListView.
13. Phase 7 – Checkout, orders and payments (Done)
Goal: a logged-in customer places an order and pays; the admin sees the order and moves it through its stages.
Delivered in two parts
• 7A: checkout form with Korean address search (Daum Postcode), order creation with bank transfer, a customer order page (/orders/[orderNo]), the order list in My Page, and in the admin an Orders list and detail page with status changes and a tracking number. Card, Toss, Kakao and Naver appear as coming soon.
• 7B: PortOne V2 sandbox for Toss Pay, Kakao Pay, Naver Pay and card, with server-side payment verification and a webhook. This needs a PortOne test account and store; the owner creates it when 7B starts.
Decisions for 7A
• Orders require login for now. Guest checkout can be added later.
• The browser sends only product ids and quantities. Prices, stock and shipping are decided on the server inside the SQL function place_order, which locks the product rows, checks stock, decrements it, writes the order with item snapshots (name, image, unit price) and returns the order number. Only the service role may execute it.
• The shipping rule (3,000 KRW, free from 50,000 KRW) comes from siteConfig.shipping and is passed into the function by trusted server code.
• Order number format BMYYMMDD-00001 (Seoul date plus a sequence).
• Statuses: pending, awaiting_deposit, paid, preparing, shipped, delivered, cancelled, refunded. Allowed moves: pending or awaiting deposit to paid or cancelled; paid to preparing or refunded; preparing to shipped or refunded; shipped to delivered or refunded; delivered to refunded. Cancelling or refunding restocks the items through the SQL function set_order_status, which also refuses any change to a closed order.
• Row-level security: a customer reads only their own orders; an admin reads all; nobody writes from the browser. All writes are server actions using the secret-key client, and admin actions call assertAdmin() first.
• Bank details and the deposit deadline shown to customers are demo values in siteConfig.bank and the message files; the client replaces them at handover.
• Order pages are noindex.
Part 7A – Done. The owner tested the whole flow: checkout, a bank transfer order, the customer order page, the order list in My Page, and the admin Orders pages with every status change, tracking number and restocking on cancel.
What 7A built
• SQL: tables orders and order_items, sequence order_seq, functions place_order and set_order_status (service role only), RLS read policies.
• src/lib/orders.ts (statuses, allowed moves, labels), src/lib/validation/checkout.ts, src/lib/actions/orders.ts (placeOrderAction), src/lib/actions/admin-orders.ts, src/lib/data/orders.ts, src/lib/format.ts (formatDateTimeLocale), siteConfig.bank (demo bank details).
• Customer: CheckoutForm with Daum address search, /checkout, /orders/[orderNo] (status steps, bank instructions, tracking), My Page order list, StatusBadge.
• Admin: /admin/orders with status tabs, /admin/orders/[id] with AdminOrderActions; Orders enabled in AdminNav.
• Message blocks Checkout and Order (Korean and English).
Part 7B – Done: online payments with PortOne V2 (sandbox)
• Methods: Toss Pay, Kakao Pay, Naver Pay and card. A method appears as available only when its channel key variable is set, so methods can be switched on one at a time.
• Flow: the order is created first (status pending, stock reserved), then the browser opens the PortOne payment window with a payment id made of the order number, an underscore and a random part. The server then asks PortOne directly (getPayment): the payment must be PAID, in KRW, and the amount must equal the order total. Only then does the SQL function mark_order_paid move the order to paid. The browser never decides that a payment succeeded.
• A webhook at /api/portone/webhook (signature checked with the webhook secret) does the same verification, so an order is still marked paid if the customer closes the window after paying. It needs the public Vercel address, so it does not run on localhost.
• A customer whose payment failed or was cancelled can press Pay now on the order page. An admin can cancel a pending order, which restocks it. Automatic expiry of old unpaid orders is not built yet.
• Refunds: marking an online-paid order as refunded in the admin first calls PortOne cancelPayment, so the money goes back; only then does the order change status and restock. Bank transfer refunds stay manual.
• SQL: orders gains payment_id (unique) and paid_at; the function mark_order_paid is idempotent.
• Variables: NEXT_PUBLIC_PORTONE_STORE_ID, NEXT_PUBLIC_PORTONE_CHANNEL_KEY_KAKAO, _TOSS, _NAVER, _CARD, and the server-only PORTONE_API_SECRET and PORTONE_WEBHOOK_SECRET.
• The owner creates a PortOne test account, a store and test channels. No real money is used in test mode; live keys come from the Korean client at handover.
7B verified by the owner on localhost. Online payments work in PortOne test mode. The Vercel-side work (environment variables, webhook address and secret) was deliberately postponed to the go-live step; see section 14.
What 7B built
• npm packages @portone/browser-sdk and @portone/server-sdk.
• src/lib/payment.ts (browser: channel keys per method, requestOnlinePayment, the browser SDK is loaded on demand), src/lib/payment-server.ts (server only: verifyAndMarkPaid, cancelOnlinePayment), src/lib/actions/payment.ts (confirmPaymentAction), src/app/api/portone/webhook/route.ts.
• placeOrderAction now accepts the online methods only when their channel key is set, and returns the total. setOrderStatusAction refunds through PortOne before it changes the order.
• UI: CheckoutForm (method selection, opens the payment window), PayNowButton on the order page, PaymentComplete page at /payment/complete.
• SQL: orders.payment_id (unique), orders.paid_at, function mark_order_paid (idempotent).
• Known gap: unpaid pending online orders are not expired automatically yet (planned in Phase 8C); the admin can cancel them by hand.
14. Vercel go-live checklist (postponed by the owner until the end)
Nothing below is needed while working on localhost. It is done once, at the end, in this order:
1.  Vercel environment variables (Production, Preview and Development), then redeploy because NEXT_PUBLIC_ values are fixed at build time: NEXT_PUBLIC_SITE_URL (the real address), NEXT_PUBLIC_SUPABASE_URL, NEXT_PUBLIC_SUPABASE_ANON_KEY, SUPABASE_SERVICE_ROLE_KEY, NEXT_PUBLIC_PORTONE_STORE_ID, NEXT_PUBLIC_PORTONE_CHANNEL_KEY_CARD, _KAKAO, _TOSS, _NAVER, PORTONE_API_SECRET, PORTONE_WEBHOOK_SECRET.
2.  Supabase Auth, URL Configuration: set the Site URL to the live address and add the live address followed by /** to the Redirect URLs.
3.  Supabase Auth, Email: turn Confirm email back on, set up a custom SMTP sender (the built-in sender allows only a few emails per hour) and write Korean email templates.
4.  PortOne console: set the webhook address to the live address followed by /api/portone/webhook and copy the webhook secret into Vercel. Test one payment on the live site and check the webhook log.
5.  Domain: connect the custom domain in Vercel, update NEXT_PUBLIC_SITE_URL, and update the Supabase and PortOne addresses.
6.  Search engines: register the site in Naver Search Advisor and Google Search Console, submit sitemap.xml, and add the verification codes.
7.  Handover items from the Korean client: real business details in src/lib/site.ts (company, representative, business and mail-order numbers, address, phone), real bank account, final Terms, Privacy and Refund text, real product photos and prices, live PortOne keys under their own licence.
8.  Final checks: run the QA list, check Lighthouse on the live site, make sure no secret is in Git, and review the Supabase and Vercel plan limits.
15. Phase 8 – Blog, pages, SEO and quality (Done)
• 8A: Blog. Posts are written by the admin on the website (Korean and English, Markdown text, cover image, publish or draft). Public /blog and /blog/[slug] with SEO and BlogPosting data; Home shows the latest posts.
• 8B: Contact form (saved in the database and read by the admin), FAQ, Terms, Privacy, Return and Refund, Shop by Country.
• 8C: sitemap.xml, robots.txt, organisation and website structured data, a proper 404 page, order cards on the admin Dashboard, automatic cancellation of old unpaid orders, accessibility and performance pass.
Part 8A – Done. The owner confirmed the Blog works end to end.
• SQL: table blog_posts (Korean and English fields, cover image, draft or published, published_at), RLS that lets the public read only published posts, three original demo posts.
• Packages react-markdown and @tailwindcss/typography (@plugin line in globals.css).
• Admin: /admin/blog list, /admin/blog/new, /admin/blog/[id] (BlogForm with Markdown preview and cover upload straight to Storage through a signed URL, BlogRowActions), actions in src/lib/actions/blog.ts (a cover must be one of our own uploaded blog files; the slug is locked after creation; the old cover file is removed when replaced or when the post is deleted).
• Public: /blog, /blog/[slug] (SEO metadata, hreflang, BlogPosting structured data, related posts), BlogCard, Markdown, Home BlogPreview now reads the database. src/lib/products.ts (old demo data) was deleted.
• Known detail: a cover that is uploaded in the form and then replaced before saving leaves an unused file in Storage; this is minor and can be cleaned later.
Part 8B – Done (after one fix). Contact, FAQ, Terms, Privacy, Return and Refund and Shop by Country work; the owner confirmed everything except the FAQ, which is fixed below.
• SQL: tables site_pages (five pages with demo text, public read) and contact_messages (no public policy; only the server writes and reads).
• Public: SitePage and siteMetadata (generic page with SEO), FaqPage (accordion plus FAQPage structured data), parseFaq, src/lib/seo.ts (pageMetadata, stripMarkdown), ContactForm (spam trap field, 5 messages per hour per address, consent checkbox), /contact-us.
• Admin: Pages (/admin/pages, PageForm, MarkdownField), Messages (/admin/messages, mark read, reply by email, delete), a Dashboard with eight cards.
• Legal texts are demo templates; the Korean client must supply the real ones and have them reviewed.
Bug found: after the admin saved the FAQ in the editor, the public FAQ showed no questions while the editor still showed them. Cause: browsers send text areas with Windows line endings (CR LF), and the FAQ parser did not recognise a heading that ended with a carriage return. Fix: the parser now accepts CR LF, accepts two to four hash marks, and the page shows the plain text if no question is found; the save action converts line endings to LF.
Part 8C – Done. The owner pushed it to GitHub after fixing a JSON mistake in the message files (a trailing comma after the last item of a block).
• src/app/sitemap.ts (both languages, with alternates, products, categories, blog posts) and src/app/robots.ts (admin, API, checkout, My Page, orders, payment, login and register pages are excluded).
• Organization and WebSite structured data and a skip-to-content link in the shop layout; Home has its own title and description; pageMetadata adds x-default.
• 404 pages: one inside the shop layout (with header and footer), one plain page for the admin area, and a catch-all route so unknown addresses show the shop 404.
• SQL function cancel_stale_orders (unpaid online orders after 2 hours, bank transfer orders without deposit after 72 hours, items go back in stock) and an admin button on the Orders page. An optional hourly schedule through pg_cron was offered.
• The public /studio prototype and src/lib/showcase-store.ts were deleted; HomeShowcase now shows a showcase only when the admin has approved one.
• FAQ line-ending fix and message-file validation commands (a Node one-liner that parses both JSON files and lists missing keys).
Lesson: when a step asks to add lines at the end of a JSON block, the last line must not end with a comma. Validate with the Node one-liner before starting the server.
16. Phase 9 – Go-live on Vercel (In progress)
All feature phases (0 to 8) are finished. This phase publishes the demo and checks it on the live address. It follows the checklist in section 14.
Order of work
1.  Local pre-flight: npm run build passes, the working tree is clean, no secret file is tracked by Git.
2.  Merge the working branch into main (Vercel's production branch).
3.  Vercel environment variables, then a fresh deployment. The first builds on Vercel may have failed since Phase 4 because the variables were missing; that is expected and is fixed here.
4.  Supabase Auth URL settings (site address and redirect addresses).
5.  Live test: browse, register, log in, bank transfer order, admin, blog, contact.
6.  PortOne: webhook address and secret, then one live-site test payment.
7.  Lighthouse on the live address; fix the weak spots.
8.  Before the handover: remove test data, set the real business details, and follow the remaining items of section 14.
Facts to remember
• Local and live use the same Supabase project, so test orders and messages made locally also appear live. A cleanup script is prepared for the handover.
• Email confirmation stays off for the demo; it is switched on, with a custom sender, before real customers use the site.
• NEXT_PUBLIC_ values are fixed at build time, so every change to them needs a redeploy.
(This section is completed when the phase is finished.)
17. Phase 9 result and Phase 10 – Redesign and responsive polish (In progress)
Phase 9 result. The site is live at https://cosmetic-website-lilac.vercel.app. Lessons: the Git repository root is D:\Cosmetic website korea while the Next.js app lives in cosmetic-website, so Vercel needs Root Directory cosmetic-website; PowerShell paths that contain [locale] need -LiteralPath; npm run build locally catches the same errors Vercel would (a leftover /studio page and one TypeScript cast were found this way); the Supabase integration in Vercel adds extra variables that our code does not use; SUPABASE_SERVICE_ROLE_KEY and PORTONE_API_SECRET must be present and marked Sensitive; the Supabase Site URL and Redirect URLs must contain the live address. The owner confirmed that everything works on the live site. PortOne webhook and the live payment test are still open.
Why Phase 10. The owner wants every page to look more beautiful and to work on laptops, desktops and phones. A concrete problem was found on the Home page: the scroll animation section moved the product only slightly, its text was hard to see or ended up above or below the screen, and its blue background (taken from the photo) did not match the brand.
Diagnosis of the Home animation
• Text colour and background came from the colours detected in the photo, so contrast was not guaranteed.
• Everything lived inside one pinned full-height stage that sits under the sticky header; on short laptop screens and on phones the text fell outside the visible area.
• Fix: the background is always a very light tint of the product colour, text is always dark ink, the text box has a fixed size, the pinned layout is used only on large screens (two columns: text on the left, product on the right), and phones and tablets get a stacked layout without scroll pinning.
Design direction (brand colours stay)
• Raspberry #a40c4c and pink #e81c68 for accents, charcoal #202428 for text, soft cream and blush surfaces, Pretendard type, large calm headings with a small uppercase label above them, generous spacing, rounded cards with soft shadows, subtle motion only, and a trust strip (shipping, payment, returns).
• Responsive targets: 360 and 390 px phones, 768 px tablets, 1024 and 1366 px laptops, 1920 px desktops. Checked with the browser device toolbar and a real phone.
Parts
• 10A: design foundations and the Home page (hero, trust strip, category cards, product section, rebuilt scroll story, journal).
• 10B: product list, product detail, cart, checkout and order pages; header and footer on small screens.
• 10C: login and register, blog, static pages, My Page, admin tables on small screens, then a full cross-device QA pass and Lighthouse.

13. Phase 9 – Design v3: sage and ivory palette, new Home, fluid sizing (Done)
Goal: restyle the whole site after the new reference image and make the top tab editable by the admin.

What was built
• Colour panel: tokens in src/app/globals.css (brand, brand-dark, brand-soft, cream, sand, ink, muted, line, gold, gold-line). All pages use the tokens, so one edit re-themes the site.
• Fonts: Cormorant Garamond for headings and logo (Korean headings use Noto Sans KR). Tighter word spacing. Font variables are set on <html> in [locale]/layout.tsx.
• Fluid sizing: html font-size uses clamp() so every rem value scales with the screen. Hero and sections use svh, vw, % and clamp, no fixed px heights.
• Top scrolling tab: AnnouncementBar + Marquee. Text is stored in the Supabase table site_settings (key "announcement", value_ko, value_en). Admin edits it at /admin/announcement ("Top tab"). Korean visitors see the Korean text, English visitors the English text. Empty text hides the tab. The table needs RLS: public read, writes only through the service role.
• Hero: HeroSlider shows every active product (photo right, hero title / name / summary / price left), auto change every 5.5 s, arrows, dots, swipe, hover pause. Hero title is the big title and falls back to the product name.
• Product cards: ivory card, round badge, serif name, short details, price, add to cart. Grid is 1 column on phone, 2 on tablet, 3 on desktop (Home, product list, related products, blog).
• Home: Hero, categories, featured products, where to buy, latest blog post (one featured card). The scroll showcase was removed from Home (it still exists on the product detail page).
• Other pages (product list, detail, cart, checkout, login, my page, orders, contact, cart drawer, blog, 404): cream cards, serif headings, sage buttons, px widths changed to rem.

Notes
• SQL for site_settings must also be run on the production Supabase project before deploying.
• Blog on Home shows one post; a slider can be added later.