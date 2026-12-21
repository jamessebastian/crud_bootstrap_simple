
// Get students from localStorage
let students = JSON.parse(localStorage.getItem("students")) || [];

let editIndex = -1;


// Display students
function displayStudents() {

    let html = "";

    students.forEach((student, index) => {

        html += `
            <tr>
                <td>${student.id}</td>
                <td>${student.name}</td>
                <td>${student.age}</td>
                <td>${student.course}</td>

                <td>
                    <button class="btn btn-warning btn-sm"
                        onclick="editStudent(${index})">
                        Edit
                    </button>

                    <button class="btn btn-danger btn-sm"
                        onclick="deleteStudent(${index})">
                        Delete
                    </button>
                </td>
            </tr>
        `;

    });

    document.getElementById("studentTable").innerHTML = html;

}


// Save students to localStorage
function saveData() {
    localStorage.setItem("students", JSON.stringify(students));
}


// CREATE
function addStudent() {

    let name = document.getElementById("name").value;
    let age = document.getElementById("age").value;
    let course = document.getElementById("course").value;

    if (name == "" || age == "" || course == "") {
        alert("Please fill all fields");
        return;
    }

    if (editIndex == -1) {

        let student = {
            id: Date.now(),
            name: name,
            age: age,
            course: course
        };

        students.push(student);

    } else {

        // UPDATE
        students[editIndex].name = name;
        students[editIndex].age = age;
        students[editIndex].course = course;

        editIndex = -1;

        document.getElementById("submitBtn").innerText = "Add Student";

    }

    saveData();
    displayStudents();
    clearForm();

}


// UPDATE - Load student details into form
function editStudent(index) {

    document.getElementById("name").value = students[index].name;

    document.getElementById("age").value = students[index].age;

    document.getElementById("course").value = students[index].course;

    editIndex = index;

    document.getElementById("submitBtn").innerText = "Update Student";

}


// DELETE
function deleteStudent(index) {

    if (confirm("Are you sure you want to delete this student?")) {

        students.splice(index, 1);

        saveData();

        displayStudents();

    }

}


// Clear form
function clearForm() {

    document.getElementById("name").value = "";
    document.getElementById("age").value = "";
    document.getElementById("course").value = "";

}


// Display existing students when page loads
displayStudents();
