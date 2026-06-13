const form = document.getElementById("studentForm");
const table = document.getElementById("studentTable");
const search = document.getElementById("search");
const filter = document.getElementById("filter");

let students = JSON.parse(localStorage.getItem("students")) || [];
let editIndex = null;

function saveToLocalStorage() {
    localStorage.setItem("students", JSON.stringify(students));
}

function displayStudents(data = students) {
    table.innerHTML = "";

    data.forEach((student, index) => {
        table.innerHTML += `
        <tr>
            <td>${student.name}</td>
            <td>${student.roll}</td>
            <td>${student.course}</td>
            <td>${student.email}</td>
            <td>
                <button class="edit" onclick="editStudent(${index})">Edit</button>
                <button class="delete" onclick="deleteStudent(${index})">Delete</button>
            </td>
        </tr>
        `;
    });
}

form.addEventListener("submit", (e) => {
    e.preventDefault();

    const student = {
        name: document.getElementById("name").value,
        roll: document.getElementById("roll").value,
        course: document.getElementById("course").value,
        email: document.getElementById("email").value
    };

    if (editIndex === null) {
        students.push(student);
    } else {
        students[editIndex] = student;
        editIndex = null;
    }

    saveToLocalStorage();
    displayStudents();
    form.reset();
});

function editStudent(index) {
    const student = students[index];

    document.getElementById("name").value = student.name;
    document.getElementById("roll").value = student.roll;
    document.getElementById("course").value = student.course;
    document.getElementById("email").value = student.email;

    editIndex = index;
}

function deleteStudent(index) {
    if (confirm("Are you sure?")) {
        students.splice(index, 1);
        saveToLocalStorage();
        displayStudents();
    }
}

search.addEventListener("keyup", () => {
    const value = search.value.toLowerCase();

    const filtered = students.filter(student =>
        student.name.toLowerCase().includes(value)
    );

    displayStudents(filtered);
});

filter.addEventListener("change", () => {
    const value = filter.value;

    if (value === "All") {
        displayStudents();
    } else {
        const filtered = students.filter(
            student => student.course === value
        );
        displayStudents(filtered);
    }
});

displayStudents();