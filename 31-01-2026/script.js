function addData(event) {
  event.preventDefault(); // stop page refresh

  // Get input values
  let name = document.getElementById("fname").value;
  let email = document.getElementById("femail").value;
  let college = document.getElementById("fclg").value;

  // Get selected gender
  let gender = document.querySelector('input[name="gender"]:checked').value ;

  // Get selected meals (checkbox)
  let meals = [];
  document.querySelectorAll('input[name="meal"]:checked').forEach((item) => {
    meals.push(item.value);
  });

  // Get food preference
  let food = document.querySelector('input[name="food"]:checked').value ;

  // Create table row
  let row = document.createElement("tr");

  row.innerHTML = `
    <td>${name}</td>
    <td>${email}</td>
    <td>${college}</td>
    <td>${gender}</td>
    <td>${meals.join(", ")}</td>
    <td>${food}</td>
  `;

  // Add row to table
  document.getElementById("tableBody").appendChild(row);

  // Clear form after submit
  document.querySelector("form").reset();
}
