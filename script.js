const nameInput = document.getElementById("nameInput");
const saveBtn = document.getElementById("saveBtn");
const clearBtn = document.getElementById("clearBtn");
const displayName = document.getElementById("displayName");
const bookmark = document.getElementById("bookmark");

// Load saved data
const savedName = localStorage.getItem("userName");
const savedBookmark = localStorage.getItem("bookmark");

if (savedName) {
  nameInput.value = savedName;
  displayName.textContent = "Hello, " + savedName + "!";
}

if (savedBookmark === "true") {
  bookmark.checked = true;
}

// Save name
saveBtn.addEventListener("click", function () {
  const name = nameInput.value.trim();

  if (name !== "") {
    localStorage.setItem("userName", name);
    displayName.textContent = "Hello, " + name + "!";
  }
});

// Save bookmark preference
bookmark.addEventListener("change", function () {
  localStorage.setItem("bookmark", bookmark.checked);
});

// Clear saved data
clearBtn.addEventListener("click", function () {
  localStorage.removeItem("userName");
  localStorage.removeItem("bookmark");

  nameInput.value = "";
  displayName.textContent = "";
  bookmark.checked = false;
});