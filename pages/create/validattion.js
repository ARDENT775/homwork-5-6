const form = document.querySelector("#create-form");

const showError = (input, message) => {
  clearError(input);
  input.classList.add("error-input");

  const error = document.createElement("div");
  error.className = "error";
  error.innerHTML = message;
  input.parentElement.appendChild(error);
};

const clearError = (input) => {
  input.classList.remove("error-input");
  const error = input.parentElement.querySelector(".error");
  if (error) {
    error.remove();
  }
};

const validateForm = () => {
  let isValid = true;

  const title = document.querySelector("#title");
  const description = document.querySelector("#description");
  const price = document.querySelector("#price");
  const image = document.querySelector("#image");

  if (title.value.trim().length < 3) {
    showError(title, "Title must be at least 3 characters.");
    isValid = false;
  } else {
    clearError(title);
  }

  if (description.value.trim() !== "" && description.value.trim().length < 10) {
    showError(description, "Описание должно содержать не менее 10 символов.");
    isValid = false;
  } else {
    clearError(description);
  }

  if (price.value.trim() === "" || isNaN(price.value) || Number(price.value) <= 0) {
    showError(price, "Price must be a number greater than 0.");
    isValid = false;
  } else {
    clearError(price);
  }

  if (!image.files.length) {
    showError(image, "Image is required.");
    isValid = false;
  } else if (!image.files[0].type.startsWith("image/")) {
    showError(image, "Only image files are allowed.");
    isValid = false;
  } else {
    clearError(image);
  }
  return isValid;
};

form.addEventListener("submit", (event) => {
  if (!validateForm()) {
    event.preventDefault();
    event.stopImmediatePropagation();
  }
}, true);