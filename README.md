# full_stack_lab
set 3
QUESTION SET - 3
Create schema-models as shown above for User and Book.
→ Use Bootstrap for client-side form validation.
Implement full CRUD functionality for managing books with the following routes:
● GET /books
● GET /book/new
● POST /book
● GET /books/:id
● GET /books/:id/edit
● PUT /books/:id
● DELETE /books/:id
Note: The title field should not be editable once a book is created.
Forms should match the fields in the schema:
● User: username, password, favoriteAuthor, membershipDate (auto)
● Book: title, author, genre, publishedDate, rating, review
Use Bootstrap to validate numeric fields (rating 1-5), required fields, and proper date
input.
Implement Passport-based authentication with these routes:
● /register
● /login
● /logout
Once logged in, show the user's favoriteAuthor in the top-right corner.
Use express-session and Passport for session management.
Maintain a proper folder structure:
● public/ – styles and Bootstrap integration
● views/ – EJS templates for displaying books and forms
● models/ – user.js and book.js
● routes/ – route files for user and book-related operations
Avoid using dummy data or pre-seeded data.
Exclude node_modules and package-lock.json from the project.
