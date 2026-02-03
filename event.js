function bookEvent() {
  let name = document.getElementById("name").value;
  let eventType = document.getElementById("eventType").value;
  let date = document.getElementById("date").value;

  if (name === "" || date === "") {
    alert("Please fill all details!");
    return;
  }

  let list = document.getElementById("bookedList");
  let li = document.createElement("li")

  li.textContent = `${name} booked ${eventType} on ${date}`;
  list.appendChild(li);

  document.getElementById("name").value = "";
  document.getElementById("date").value = "";
}
