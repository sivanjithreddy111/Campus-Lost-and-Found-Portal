# Sai University Project Report - Content Guide

> Transfer this content into the official Sai University report template. Check the prescribed template for title-page layout, margins, font, and page numbering.

## Title
Campus Lost and Found Portal

## Abstract
The Campus Lost and Found Portal is a responsive web application that helps university students report lost belongings and items they have found. Users can create accounts, publish reports, search listings, submit claims, and track their requests. The application uses HTML, CSS, and JavaScript for the frontend, Node.js and Express for the backend, and MongoDB for persistent data storage. Authentication and authorization are implemented using JSON Web Tokens. The portal aims to make campus item recovery more organized and accessible.

## 1. Introduction
Describe the problem of misplaced belongings on campus and the need for a centralized platform to connect people who lose items with people who find them.

## 2. Objectives
- Build a responsive campus lost-and-found portal.
- Enable students to report lost and found items.
- Provide search and filtering.
- Enable claim submission and review.
- Store information persistently in MongoDB.
- Provide secure login and role-based access.
- Test REST APIs using Postman.

## 3. System Requirements
### Software
- Node.js and npm
- MongoDB / MongoDB Atlas
- Visual Studio Code (or another editor)
- Browser
- Postman
- Git and GitHub

### Hardware
Add your own system configuration.

## 4. System Design
Include architecture diagram: Browser frontend → Express REST API → MongoDB database.
Include use-case diagram for Student and Admin.
Include database schema descriptions for User, Item, and Claim.

## 5. Implementation
Explain pages: Home, Login, Registration, Browse Items, Report Item, Dashboard.
Explain backend routes, JWT authentication middleware, validation, and ownership checks.

## 6. Database
User: name, email, password hash, role.
Item: title, type, category, description, location, date, image URL, status, poster.
Claim: item reference, claimant reference, message, status.

## 7. Testing
Insert screenshots of Postman tests. Include at least 8 tests and record actual result/status:
1. Health endpoint succeeds.
2. Register with valid data.
3. Login with valid data.
4. Login with invalid credentials returns 401.
5. Retrieve all listings.
6. Search/filter listings.
7. Create listing with authentication.
8. Create listing without authentication returns 401.
9. Get listing by ID.
10. Update listing as owner.
11. Submit claim.
12. Retrieve own claims.
Do not report tests as passed until you actually run them.

## 8. Screenshots
Insert screenshots of the homepage, registration/login, item listings, report form, dashboard, admin view, and Postman responses.

## 9. Deployment
Add the actual deployed URL, hosting platform, database hosting information, and screenshots. Do not invent a deployment link.

## 10. Results and Conclusion
Summarize implemented functionality, limitations, and future enhancements.

## 11. References
List official documentation used (Express, MongoDB, Node.js, MDN, Postman).

## 12. AI Assistance Disclosure
Describe any AI assistance used according to the instructor's policy. Make sure you can explain and modify every submitted section of code.
