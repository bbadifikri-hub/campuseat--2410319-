# AI usage log

Using AI never costs marks; a vague or missing log does.
Add a new section every week, before you tag. Did not use AI? Write "None" under Tool(s).

## Week 1
- Tool(s): deepseek
- What I asked for: i asked for the error
- What I kept, changed or rejected, and why: i changed the path went i import file
- One thing the AI got wrong and how I fixed it: when i ask to change the color ai would not give the right color, so i search it for my self.

## Week 2
- Tool(s): deepseek
- What I asked for: i asked why my website gone blank
- What I kept, changed or rejected, and why: i forget to import the file thats why promp can read the data path
- One thing the AI got wrong and how I fixed it: Ai always told me that my coding is wrong because it say the file is not exist, but I found the file is exist but it is in lower form but went i import I read it as capital.

## Week 3
- Tool: Deepseek
- Asked: How to create controlled form with validation 
- Kept:  validate() struction and handleSubmit
- Changed: adding validation pickup time
- AI got wrong: AI forgot preventDefault, I add it by my own

## Week 4
- Tool(s): DeepSeek
- What I asked for: help building the "recently viewed" personal feature (digit 9) with useLocalStorage and showing it on the home page
- What I kept, changed or rejected, and why: kept the hook + localStorage approach; changed the dedupe logic to use filter + slice so the list stays max 5 with newest first
- One thing the AI got wrong and how I fixed it: AI first suggested storing the list with useState only, which would lose the data on refresh — I switched to useLocalStorage and tested by refreshing the page

## Week 5
- Tool(s): DeepSeek
- What I asked for: help me identify my error
- What I kept, changed or rejected, and why: I kept AuthProvider.jsx ( TODO 1,2,3 & 4)
- One thing the AI got wrong and how I fixed it: AI said cart shape was mismatch, but originaly cartpage already bridge wrapper.

## Week 6
- Tool(s): Claude
- What I asked for: I'm asking for a review of services/orders.js, services/vendors.js, useRecentlyViewed, and HomePage.
- What I kept, changed or rejected, and why: Claude found that the Clear button in Recently Viewed wasn't working because clearRecent uses doc and setDoc which weren't imported. I added clearRecentInFirestore(uid) in services/vendors.js and called it from the hook. Claude also mentioned that placeOrders quietly skips rows without a vendorId and calculates the total with floats. I logged it but haven't changed it yet.
- One thing the AI got wrong and how I fixed it: AI using code that wasn't shown in the code along made me understand less. I replaced that advanced code with the code along and made some improvements.

## Week 7
- Tool(s): Claude
- What I asked for: I uploaded firestore.rules and asked for a review.
- What I kept, changed or rejected, and why: Claude confirmed that the users and recent rules matched what I understood, and pointed out that the orders create rule didn’t check total and items. I added total >= 0 and items.size() > 0 to that rule. I confirmed that orders can still be created after the change.
- One thing the AI got wrong and how I fixed it: On the first review, Claude warned that the SeedPage should be removed or locked before deployment. That was too early because he hadn’t seen App.jsx yet, which already places the /seed route under import.meta.env.DEV and the admin RoleRoute. I checked it myself and confirmed that the warning wasn’t necessary.

## Week 8
- Tool(s): Claude
- What I asked for: This weekend I also asked for a review of all my components, hooks, and tests, and help drafting the M2 report from my code.
- What I kept, changed or rejected, and why:Claude found a changeQty bug in CartProvider (no return in setCart, so the cart became undefined). I fixed it and tested the − and + buttons. I ran npm test and all 7 tests passed. I checked the M2 draft report I generated against my own code and Firebase console, and I rewrote the sentences in my own words.
- One thing the AI got wrong and how I fixed it: Claude thought there was an issue with the test file names (features_test.js and Counter_test.jsx) because the uploaded file names were different. It's actually just an upload effect, and the files in my project are already named features.test.js and Counter.test.jsx. My tests do pass and that advice isn't necessary.

