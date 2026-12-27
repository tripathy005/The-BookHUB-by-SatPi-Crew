# The BookHUB

The BookHUB is a MERN web app for browsing and reading books, with a dashboard for managing books and users. This repository contains a React frontend and an Express API backed by MongoDB. The accompanying project report describes the intended system; this README focuses on the behavior and setup of the code in this repository.

## Features

- Browse books by category and open or download their PDFs.
- Sign up, log in, view a profile, and update a name or password.
- Use light or dark mode and a responsive interface.
- View the dashboard as a user whose role is `admin`, with controls for books and users.
- Submit the contact form through Web3Forms.
- Upload book images and PDFs through Cloudinary when adding books.

The book categories defined by the backend are `Free`, `Historical`, `Poetry`, `Motivational`, `Manga`, and `Other`.

## Purpose and scope

The project report presents The BookHUB as an e-book management system that improves access to digital books and gives administrators a way to maintain the collection. Its goals are to make books easier to discover by category, allow readers to read or download available PDFs, and provide an interface for managing books and users. The application is divided into a reader experience, an administration dashboard, an API, and MongoDB storage.

The report also proposes features beyond the current code. The descriptions below distinguish its requirements from the implementation so that the README can be used as both project documentation and a practical setup guide.

## Requirements and user flows

### Functional requirements

| Area | Requirement and flow | Current implementation |
| --- | --- | --- |
| Accounts | A visitor registers with a name, email, and password, then logs in to use reader features. | The signup and login forms call `/user/signup` and `/user/login`. Passwords are hashed with bcryptjs before storage. |
| Reader access | A logged-in reader browses the catalogue, searches or filters by category, opens a PDF in the browser, or downloads it. | The courses page and book cards use records returned by `/book`. The PDF viewer displays the URL stored in `pdf_file`. |
| Profile | A user sees their name, email, and role and can change their name or password. | The profile component calls `/user/update/:id`; the API checks the old password before saving changes. |
| Appearance | Readers can use the site on desktop or mobile and switch between light and dark themes. | React, Tailwind CSS, and DaisyUI provide the interface; the theme choice is saved in browser local storage. |
| Contact | A visitor submits a name, email, and message for feedback or support. | The form sends the message directly to Web3Forms. The report's proposed MongoDB message storage is not implemented. |
| Book administration | An admin adds books, updates their details, and deletes them. | The dashboard uses the book API. New image and PDF files are uploaded to Cloudinary, then their URLs are saved in MongoDB. |
| User administration | An admin views users, removes users, and adds user or admin accounts. | The dashboard uses `/user`, `/user/:id`, and `/user/signup`. |

The main reader flow is **sign up or log in → browse or search books → open or download a PDF**. The main admin flow is **log in with an admin role → open the dashboard → manage books or users**. The contact page is a separate flow that sends a message to Web3Forms.

### Quality and operating requirements from the report

- **Usability:** The report calls for a responsive interface usable from desktop and mobile browsers, clear navigation, category-based discovery, and a theme toggle.
- **Data management:** MongoDB stores user and book records. Book images and PDFs are represented by URLs, with uploads handled through Cloudinary in the frontend.
- **Security:** The report calls for protected user data, authenticated access, and role-based admin actions. Password hashing is implemented, but server-side authentication and authorization remain incomplete; see [Current implementation notes](#current-implementation-notes).
- **Maintainability and growth:** The report proposes separate frontend, backend, and database layers and room for future features. This repository follows that basic layout.
- **Network access:** Development needs an internet connection for MongoDB Atlas, Cloudinary uploads, Web3Forms, and the externally loaded PDF worker and fonts used by the frontend.

### Hardware and software listed in the report

| Type | Requirement stated in the project report |
| --- | --- |
| Processor | Intel i5 or equivalent |
| Memory | At least 8 GB RAM |
| Storage | At least 20 GB free |
| Network | Stable internet connection |
| Operating system | Windows, macOS, or Linux |
| Backend runtime | Node.js 16 or above, plus npm |
| Database | MongoDB 5 or above |
| Frontend | React 18 or above |
| Development and browser tools | VS Code or equivalent; Chrome, Firefox, or equivalent |

These are the report's targets, not measured minimums. For this repository, choose a Node.js release supported by the installed Vite and backend dependencies; the report's Node.js 16 target may be too old for the frontend toolchain.

## Tech stack

| Part | Technology |
| --- | --- |
| Frontend | React 18, Vite 6, React Router, Tailwind CSS, DaisyUI |
| Backend | Node.js, Express 4, Mongoose 8 |
| Database | MongoDB, including MongoDB Atlas |
| File uploads | Cloudinary |
| Contact form | Web3Forms |

## Project layout

```text
backend/
  controller/       Book and user request handlers
  model/            Mongoose schemas
  route/            Express routes
  index.js          API entry point
frontend/
  public/           Static files
  src/components/   UI components
  src/pages/        Page components
  src/context/      Client-side auth state
  vite.config.js    Vite development server
```

## System design and diagrams

### Architecture

```mermaid
flowchart LR
    Browser[Browser: React and Vite] -->|HTTP requests| API[Express API]
    API -->|Mongoose| DB[(MongoDB: users and books)]
    Browser -->|Book file uploads| Cloudinary[Cloudinary]
    Browser -->|Contact form| Web3Forms[Web3Forms]
    Browser -->|Read or download PDF URL| PDF[Book PDF]
```

The browser renders pages and calls the Express API at `localhost:5005` during local development. The API reads and writes `User` and `Book` documents in MongoDB. Cloudinary stores uploaded book files; MongoDB stores the returned URLs. Contact messages bypass this API and go to Web3Forms.

### ER and class diagrams

The following Mermaid class diagram represents the **class/ER-style diagram in the project report** (PDF page 19). It shows `Admin` as a specialized `User` and includes a `Message` concept. Its `Book` fields `author` and `description` are conceptual; they are not fields in the current Mongoose model.

```mermaid
classDiagram
    User <|-- Admin
    class User {
        +id
        +name
        +email
        +password
        +role
        +login()
        +viewBooks()
    }
    class Admin {
        +addBook()
        +deleteBook()
        +manageUsers()
    }
    class Book {
        +id
        +title
        +category
        +author
        +description
        +displayDetails()
    }
    class Message {
        +senderName
        +email
        +messageContent
        +send()
    }
```

The **implemented data model** is simpler:

```mermaid
erDiagram
    USER {
        ObjectId _id PK
        string fullname
        string email UK
        string password
        string role
    }
    BOOK {
        ObjectId _id PK
        string name
        string title
        string category
        string image
        string pdf_file
    }
```

`User.role` is either `user` or `admin`; admins are not a separate MongoDB collection. `Book.category` must be one of the categories listed above. The code does not store which user read or managed a book, so there is no persisted relationship between the two collections. There is no `Message` collection because the contact form uses Web3Forms.

### Data flow diagram

This Mermaid flowchart represents the **DFD in the project report** (PDF page 22). It includes the report's reader processes `1.1` through `1.6` and admin processes `2.0` through `2.3`.

```mermaid
flowchart LR
    Reader[User] --> Register["1.1 Register and log in"]
    Reader --> Access["1.2 Access books"]
    Reader --> Search["1.3 Search and filter"]
    Reader --> Download["1.4 Download PDF"]
    Reader --> Feedback["1.5 Give feedback and contact"]
    Reader --> Profile["1.6 Update profile"]

    Admin[Admin] --> Dashboard["2.0 Access admin dashboard"]
    Dashboard --> ManageBooks["2.1 Create, update, delete books"]
    Dashboard --> ManageUsers["2.2 View and delete users"]
    Dashboard --> AddUsers["2.3 Add users and admins"]

    Register --> System[The BookHUB]
    Access --> System
    Search --> System
    Download --> System
    Feedback --> System
    Profile --> System
    ManageBooks --> System
    ManageUsers --> System
    AddUsers --> System

    System <--> UsersDB[(Users)]
    System <--> BooksDB[(Books)]
```

In the current code, registration, login, profile updates, book listing, and dashboard actions pass through the Express API to MongoDB. Searching and filtering happen in the frontend after it retrieves book data. PDF viewing and downloading use stored URLs. Feedback goes to Web3Forms instead of the `users` or `books` collections.

### Pages and actors

| Actor or page | Description |
| --- | --- |
| Visitor | Can view the home, about, contact, and signup pages. |
| Reader | Can reach the `/course` route after login and browse books. |
| Admin | Has a client-side route to `/dashboard` for book and user management. |
| PDF viewer | `/pdf-viewer` displays the PDF URL passed in the query string. |

The report describes use cases for registration, login, browsing, reading, downloading, contacting support, and administering books and users. Its future enhancements include recommendations, multilingual support, a chatbot, offline access, reviews, subscriptions, and stronger access controls; these are proposed work, not current features.

## Run locally

You need Node.js, npm, and a MongoDB database your machine can reach. Use two terminals from the project root.

1. Install dependencies:

   ```bash
   cd backend
   npm install
   cd ../frontend
   npm install
   ```

2. Create `backend/.env` with your own MongoDB connection string:

   ```dotenv
   PORT=5005
   MONGODB_URI=mongodb+srv://<database-user>:<password>@<cluster-host>/<database-name>?retryWrites=true&w=majority
   ```

   Use an Atlas **database user**, not your Atlas account login. Encode special characters in the username or password for a URI. Keep this file private.

3. To use the dashboard's book upload form, create `frontend/.env` with the Cloudinary cloud name:

   ```dotenv
   VITE_CLOUD_NAME=<your-cloudinary-cloud-name>
   ```

   The upload component uses a Cloudinary upload preset named `satpicrew`; that preset must be available in the chosen cloud for uploads to work.

4. Start the API in one terminal:

   ```bash
   cd backend
   npm run dev
   ```

5. Start the frontend in another terminal:

   ```bash
   cd frontend
   npm run dev
   ```

The frontend runs at `http://localhost:4000` and its API calls target `http://localhost:5005`. Set `PORT=5005` in the backend because the frontend currently uses that URL directly. Both `.env` files and `node_modules` are ignored by Git.

## API routes

| Method | Route | Purpose |
| --- | --- | --- |
| `GET` | `/book` | List books |
| `POST` | `/book/addBook` | Add a book |
| `PUT` | `/book/:id` | Update a book |
| `DELETE` | `/book/:id` | Delete a book |
| `POST` | `/user/signup` | Register a user |
| `POST` | `/user/login` | Log in |
| `GET` | `/user` | List users |
| `PUT` | `/user/update/:id` | Update a profile |
| `DELETE` | `/user/:id` | Delete a user |

Book records contain `name`, `title`, `category`, `image`, and `pdf_file`; the last two fields store URLs. User records contain `fullname`, `email`, a hashed `password`, and a `role` (`user` or `admin`).

## Current implementation notes

- The frontend stores the returned user object in browser local storage. The API does not issue a token or enforce role checks on its routes, so the dashboard's client-side role check is not server-side authorization.
- The contact form posts directly to Web3Forms; it does not store messages in MongoDB.
- The frontend has `npm run build` and `npm run lint` scripts. The backend's `npm test` script is a placeholder. The project report discusses tests and planned features that are not included in this repository.
- If MongoDB authentication fails, check the database user's credentials, the cluster in `MONGODB_URI`, and URI encoding. The API should report a connection error rather than start successfully.

## Background

The project report, *Project DOC THE BOOKHUB.pdf*, describes the original e-book management goals and design. It also lists potential future work such as recommendations, multilingual support, reviews, and offline access; those are not presented here as implemented features.
