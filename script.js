// ===== STUDENT MANAGEMENT SYSTEM =====
// This file handles all the student data and operations

// ------- STARTING UP THE APPLICATION -------

// Load students from storage OR create sample students
function initializeStudents() {
    // Check if we have saved students in the browser
    const saved = localStorage.getItem('students');
    
    // If yes, load them
    if (saved) {
        return JSON.parse(saved);
    }
    
    // If no, create sample students for testing
    return [
        {
            id: 1,
            name: 'John Doe',
            email: 'john@example.com',
            phone: '555-0101',
            grade: 'A',
            gpa: 3.8,
            enrollmentDate: new Date().toISOString()
        },
        {
            id: 2,
            name: 'Jane Smith',
            email: 'jane@example.com',
            phone: '555-0102',
            grade: 'B',
            gpa: 3.5,
            enrollmentDate: new Date().toISOString()
        },
        {
            id: 3,
            name: 'Bob Johnson',
            email: 'bob@example.com',
            phone: '555-0103',
            grade: 'A',
            gpa: 3.9,
            enrollmentDate: new Date().toISOString()
        }
    ];
}

// Load all students
let students = initializeStudents();
// This variable remembers which student we are currently editing (if any)
let currentEditId = null;

// Save all student data to browser storage
function saveToLocalStorage() {
    localStorage.setItem('students', JSON.stringify(students));
}


// ------- SHOWING MESSAGES -------

// Show a success or error message to the user
function showAlert(message, messageType = 'success') {
    // Get the place where we show alerts
    const alertContainer = document.getElementById('alertContainer');
    
    // Create a new message box
    const alertBox = document.createElement('div');
    alertBox.className = `alert alert-${messageType}`;
    alertBox.innerHTML = `
        <span>${message}</span>
        <span class="close-alert" onclick="this.parentElement.remove()">&times;</span>
    `;
    
    // Add it to the page
    alertContainer.appendChild(alertBox);
    
    // Remove the message after 5 seconds
    setTimeout(() => {
        alertBox.remove();
    }, 5000);
}

// ------- CHANGING PAGES -------

// Switch to a different page view
function switchView(viewName) {
    // Hide all pages
    document.querySelectorAll('.view-section').forEach(section => {
        section.classList.remove('active');
    });
    
    // Show the page we want
    document.getElementById(viewName).classList.add('active');
    
    // Update the navbar to highlight current page
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
    });
}


// ===== ADDING NEW STUDENTS (CREATE) =====

// Show the form to add a new student
function showAddForm(event) {
    // If called from a link, stop the default action
    if (event) event.preventDefault();
    
    // Clear the edit mode
    currentEditId = null;
    document.getElementById('studentId').value = '';
    // Clear all fields in the form
    document.getElementById('studentForm').reset();
    
    // Change the title to "Add New Student"
    document.getElementById('formTitle').textContent = '➕ Add New Student';
    
    // Show the form page
    switchView('formView');
    document.querySelector('.nav-link').classList.add('active');
}

// Save the student when form is submitted
function handleFormSubmit(event) {
    // Stop the form from doing normal submission
    event.preventDefault();
    
    // Get all the values from the form
    const id = document.getElementById('studentId').value;
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const phone = document.getElementById('phone').value.trim();
    const grade = document.getElementById('grade').value;
    const gpaText = document.getElementById('gpa').value;
    const gpa = gpaText ? parseFloat(gpaText) : null;
    
    // Check if important fields are filled
    if (!name || !email || !phone) {
        showAlert('Please fill in all required fields', 'error');
        return;
    }
    
    // If we are editing (id exists)
    if (id) {
        // Find the student to update
        const student = students.find(s => s.id === parseInt(id));
        if (student) {
            // Update their information
            student.name = name;
            student.phone = phone;
            student.grade = grade;
            student.gpa = gpa;
            showAlert('Student updated successfully!', 'success');
        }
    } else {
        // We are adding a new student
        
        // Check if email is already used
        if (students.some(s => s.email.toLowerCase() === email.toLowerCase())) {
            showAlert('Email already exists!', 'error');
            return;
        }
        
        // Create the new student object
        const newStudent = {
            id: Date.now(),  // Use current time as unique ID
            name,
            email,
            phone,
            grade,
            gpa,
            enrollmentDate: new Date().toISOString()
        };
        
        // Add to our list
        students.push(newStudent);
        showAlert('Student added successfully!', 'success');
    }
    
    // Save to browser storage
    saveToLocalStorage();
    // Go back to viewing all students
    showAllStudents();
}


// ===== VIEWING ALL STUDENTS (READ) =====

// Show the list of all students
function showAllStudents(event) {
    // If called from a link, stop the default action
    if (event) event.preventDefault();
    
    // Show the home page
    switchView('allStudentsView');
    document.querySelectorAll('.nav-link')[0].classList.add('active');
    
    // Display all students in the table
    renderStudentsTable(students);
    
    // Set up live search
    const searchInput = document.getElementById('searchInput');
    searchInput.addEventListener('input', filterStudents);
}

// Filter students based on search input
function filterStudents() {
    // Get what the user typed
    const query = document.getElementById('searchInput').value.toLowerCase();
    
    // Find students that match the search
    const filtered = students.filter(student =>
        student.name.toLowerCase().includes(query) ||
        student.email.toLowerCase().includes(query)
    );
    
    // Show only the filtered students
    renderStudentsTable(filtered);
}

// Display students in a table
function renderStudentsTable(studentsToShow) {
    const container = document.getElementById('studentsTableContainer');
    
    // If no students, show empty state
    if (studentsToShow.length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                <p>😢 No students found. <a href="#" onclick="showAddForm(event)">Add a student</a> to get started!</p>
            </div>
        `;
        return;
    }
    
    // Start building the table
    let tableHTML = `
        <table class="students-table">
            <thead>
                <tr>
                    <th>ID</th>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Phone</th>
                    <th>Grade</th>
                    <th>GPA</th>
                    <th>Enrollment Date</th>
                    <th>Actions</th>
                </tr>
            </thead>
            <tbody>
    `;
    
    // Add each student as a row in the table
    studentsToShow.forEach(student => {
        // Format the dates nicely
        const enrollDate = new Date(student.enrollmentDate).toLocaleDateString();
        // Show GPA number or N/A if not set
        const gpaDisplay = student.gpa ? student.gpa.toFixed(2) : 'N/A';
        // Show grade or N/A if not set
        const gradeDisplay = student.grade || 'N/A';
        
        tableHTML += `
            <tr>
                <td>${student.id}</td>
                <td><strong>${student.name}</strong></td>
                <td>${student.email}</td>
                <td>${student.phone}</td>
                <td><span class="grade-badge">${gradeDisplay}</span></td>
                <td>${gpaDisplay}</td>
                <td>${enrollDate}</td>
                <td class="action-cell">
                    <button class="btn btn-sm btn-info" onclick="showStudentDetails(${student.id})">View</button>
                    <button class="btn btn-sm btn-primary" onclick="showEditForm(${student.id})">Edit</button>
                    <button class="btn btn-sm btn-danger" onclick="deleteStudent(${student.id})">Delete</button>
                </td>
            </tr>
        `;
    });
    
    // Close the table
    tableHTML += `
            </tbody>
        </table>
    `;
    
    // Put the table on the page
    container.innerHTML = tableHTML;
}


// Show full details of one student
function showStudentDetails(id) {
    // Find the student with this ID
    const student = students.find(s => s.id === id);
    if (!student) {
        showAlert('Student not found', 'error');
        return;
    }
    
    // Format the enrollment date nicely
    const enrollDate = new Date(student.enrollmentDate).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });
    
    // Show GPA or N/A
    const gpaDisplay = student.gpa ? student.gpa.toFixed(2) : 'N/A';
    // Show grade or N/A
    const gradeDisplay = student.grade || 'N/A';
    
    // Build the detail page
    const detailCard = document.getElementById('detailCard');
    detailCard.innerHTML = `
        <div class="detail-header">
            <h2>${student.name}</h2>
            <div class="detail-actions">
                <button class="btn btn-primary" onclick="showEditForm(${student.id})">Edit</button>
                <button class="btn btn-danger" onclick="deleteStudent(${student.id})">Delete</button>
                <button class="btn btn-secondary" onclick="showAllStudents()">Back</button>
            </div>
        </div>

        <div class="detail-body">
            <div class="detail-row">
                <span class="detail-label">ID:</span>
                <span class="detail-value">${student.id}</span>
            </div>

            <div class="detail-row">
                <span class="detail-label">Email:</span>
                <span class="detail-value"><a href="mailto:${student.email}">${student.email}</a></span>
            </div>

            <div class="detail-row">
                <span class="detail-label">Phone:</span>
                <span class="detail-value"><a href="tel:${student.phone}">${student.phone}</a></span>
            </div>

            <div class="detail-row">
                <span class="detail-label">Enrollment Date:</span>
                <span class="detail-value">${enrollDate}</span>
            </div>

            <div class="detail-row">
                <span class="detail-label">Grade:</span>
                <span class="detail-value"><span class="grade-badge">${gradeDisplay}</span></span>
            </div>

            <div class="detail-row">
                <span class="detail-label">GPA:</span>
                <span class="detail-value">${gpaDisplay}</span>
            </div>
        </div>
    `;
    
    // Show the detail page
    switchView('detailView');
}


// ===== EDITING STUDENTS (UPDATE) =====

// Show the edit form for a student
function showEditForm(id) {
    // Find the student to edit
    const student = students.find(s => s.id === id);
    if (!student) {
        showAlert('Student not found', 'error');
        return;
    }
    
    // Remember which student we're editing
    currentEditId = id;
    
    // Fill in the form with their current data
    document.getElementById('studentId').value = student.id;
    document.getElementById('name').value = student.name;
    document.getElementById('email').value = student.email;
    // Don't allow changing email
    document.getElementById('email').disabled = true;
    document.getElementById('phone').value = student.phone;
    document.getElementById('grade').value = student.grade || '';
    document.getElementById('gpa').value = student.gpa || '';
    
    // Update the form title
    document.getElementById('formTitle').textContent = `✏️ Edit Student - ${student.name}`;
    
    // Show the form page
    switchView('formView');
}

// ===== DELETING STUDENTS (DELETE) =====

// Delete a student
function deleteStudent(id) {
    // Find the student
    const student = students.find(s => s.id === id);
    if (!student) {
        showAlert('Student not found', 'error');
        return;
    }
    
    // Ask the user to confirm
    if (confirm(`Are you sure you want to delete ${student.name}?`)) {
        // Remove the student from the list
        students = students.filter(s => s.id !== id);
        // Save the change
        saveToLocalStorage();
        // Show success message
        showAlert(`${student.name} has been deleted successfully!`, 'success');
        // Go back to viewing all students
        showAllStudents();
    }
}


// ===== STATISTICS PAGE =====

// Show the statistics page
function showStatistics(event) {
    // If called from a link, stop the default action
    if (event) event.preventDefault();
    
    // Show the statistics page
    switchView('statisticsView');
    document.querySelectorAll('.nav-link')[2].classList.add('active');
    
    // Calculate all the statistics
    const stats = calculateStatistics();
    // Display them on the page
    renderStatistics(stats);
}

// Calculate useful statistics
function calculateStatistics() {
    // Count total number of students
    const totalStudents = students.length;
    
    // Find students that have a GPA recorded
    const studentsWithGPA = students.filter(s => s.gpa !== null && s.gpa !== undefined);
    
    // Calculate average GPA
    let avgGPA = 0;
    if (studentsWithGPA.length > 0) {
        // Add up all the GPAs
        const totalGPA = studentsWithGPA.reduce((sum, s) => sum + s.gpa, 0);
        // Divide by number of students
        avgGPA = (totalGPA / studentsWithGPA.length).toFixed(2);
    }
    
    // Return the statistics
    return {
        totalStudents,
        avgGPA,
        studentsWithGPA: studentsWithGPA.length
    };
}

// Display the statistics on the page
function renderStatistics(stats) {
    const container = document.getElementById('statsContainer');
    
    // Build three stat cards
    container.innerHTML = `
        <div class="stat-card">
            <div class="stat-icon">👥</div>
            <div class="stat-content">
                <h3>Total Students</h3>
                <p class="stat-number">${stats.totalStudents}</p>
            </div>
        </div>

        <div class="stat-card">
            <div class="stat-icon">⭐</div>
            <div class="stat-content">
                <h3>Average GPA</h3>
                <p class="stat-number">${stats.avgGPA}</p>
            </div>
        </div>

        <div class="stat-card">
            <div class="stat-icon">📈</div>
            <div class="stat-content">
                <h3>Students with GPA</h3>
                <p class="stat-number">${stats.studentsWithGPA}</p>
            </div>
        </div>
    `;
    
    // Add buttons to go to other pages
    container.innerHTML += `
        <div style="grid-column: 1 / -1; text-align: center; margin-top: 20px;">
            <a href="#" class="btn btn-primary" onclick="showAllStudents(event)">View All Students</a>
            <a href="#" class="btn btn-success" onclick="showAddForm(event)">Add New Student</a>
        </div>
    `;
}

// ===== START THE APPLICATION =====

// When the page loads, show the home page
document.addEventListener('DOMContentLoaded', function() {
    showAllStudents();
    
    // Make sure email field is not disabled when starting fresh
    document.getElementById('studentForm').addEventListener('reset', function() {
        document.getElementById('email').disabled = false;
    });
});
