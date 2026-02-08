# Student Management System

A simple, responsive student management system built with pure HTML, CSS, and JavaScript. All data is stored in the browser's localStorage for persistence.

## Features

### CRUD Operations
- **CREATE**: Add new students with name, email, phone, grade, and GPA
- **READ**: View all students in a table format, view individual student details
- **UPDATE**: Edit student information (email cannot be changed once set)
- **DELETE**: Remove students from the system

### Additional Features
- **Search**: Search students by name or email in real-time
- **Statistics**: View total students, average GPA, and students with GPA recorded
- **Data Persistence**: All data is automatically saved to browser localStorage
- **Responsive Design**: Works on desktop, tablet, and mobile devices
- **Alert System**: Visual feedback for all actions (add, update, delete)

## File Structure

```
Student/
├── index.html       # Main HTML file with page structure
├── style.css        # CSS styling for the entire application
├── script.js        # JavaScript with all CRUD operations
└── README.md        # This file
```

## How to Use

1. **Open the Application**
   - Simply open `index.html` in any modern web browser
   - No server or installation required

2. **Add a Student**
   - Click "Add Student" in the navigation bar
   - Fill in the required fields (Name, Email, Phone)
   - Optionally add Grade and GPA
   - Click "Save Student"

3. **View Students**
   - Navigate to "Home" to see all students in a table
   - Use the search box to filter by name or email
   - Click "View" to see detailed information about a student

4. **Edit a Student**
   - Click "Edit" next to a student or on their detail page
   - Update the information (email cannot be changed)
   - Click "Update Student"

5. **Delete a Student**
   - Click "Delete" next to a student in the table or detail page
   - Confirm the deletion

6. **View Statistics**
   - Click "Statistics" to see:
     - Total number of students
     - Average GPA of all students
     - Number of students with GPA recorded

## Data Storage

All student data is automatically saved to your browser's localStorage. This means:
- Data persists between browser sessions
- Data is stored locally on your device
- Clearing browser cache will delete the data
- No server or database required

## Sample Data

The application comes with 3 sample students pre-loaded:
- John Doe
- Jane Smith
- Bob Johnson

You can delete these and add your own students.

## Browser Compatibility

Works on all modern browsers:
- Chrome/Chromium
- Firefox
- Safari
- Edge

## Form Validation

- **Required Fields**: Name, Email, Phone
- **Email**: Must be valid email format
- **Duplicate Email**: Cannot add students with the same email
- **GPA**: Must be between 0 and 4.0
- **Phone**: Any valid phone format

## Tips

- Use the search feature to quickly find students by name or email
- Email addresses cannot be changed after creation to maintain data integrity
- Delete actions are reversible only if you have saved the data somewhere else
- The statistics page provides quick insights about your student database

## Future Enhancements

Potential features to add:
- Export data to CSV
- Import data from CSV
- Sort table by any column
- Student photo uploads
- Attendance tracking
- Grade management
- Dark mode

---
Created: February 8, 2026
