document.getElementById("fname").addEventListener("input", function () {
  this.value = this.value.replace(/[^a-zA-Z\s]/g, ""); 
  if (this.value.length > 12) {
    this.value = this.value.slice(0, 12);
  }
});


document.getElementById("age").addEventListener("input", function () {
  this.value = this.value.replace(/[^0-9]/g, ""); 
  var age = parseInt(this.value);

  if (this.value.length > 2) {
    this.classList.add("error"); 
  } else if (this.value.length === 2 && (age < 18 || age > 60)) {
    this.classList.add("error"); 
  } else {
    this.classList.remove("error");
  }
});



function addStudent() {
  var name = document.getElementById("fname").value.trim();
  var age = document.getElementById("age").value.trim();

  if (!name || !age) {
    alert("Please fill in all fields.");
    return;
  }

  var ageVal = parseInt(age);
  if (ageVal < 18 || ageVal > 60) {
    alert("Age must be between 18 and 60.");
    return;
  }

  var courses = [];
  document.querySelectorAll("input[type=checkbox]:checked").forEach(c => {
    courses.push(c.value);
  });

  if (courses.length === 0) {
    alert("Please select at least one course.");
    return;
  }


  var tableBody = document.querySelector("#studentTable tbody");
  var row = document.createElement("tr");

  row.innerHTML = `
    <td>${name}</td>
    <td>${age}</td>
    <td>${courses.join(", ")}</td>
    <td><button onclick="deleteRow(this)">Delete</button></td>
  `;

  tableBody.appendChild(row);

 
  document.getElementById("studentForm").reset();
}


function deleteLast() {
  var tableBody = document.querySelector("#studentTable tbody");
  if (tableBody.lastChild) {
    tableBody.removeChild(tableBody.lastChild);
  }
}


function deleteAll() {
  document.querySelector("#studentTable tbody").innerHTML = "";
}


function deleteRow(button) {
  var row = button.parentNode.parentNode;
  row.remove();
}

