// PART E: CONTACT FORM VALIDATION (contact.html)
const form = document.querySelector("#contactForm");
const firstName = document.querySelector("#firstName");
const email = document.querySelector("#email");
const message = document.querySelector("#message");
const consent = document.querySelector("#consent");
const confirmBox = document.querySelector("#confirmBox");
// - On submit: preventDefault, check every required field.
form.addEventListener("submit", function (event) {
  event.preventDefault();

  let firstInvalid = null;

if (firstName.value.trim() === "") {
    firstName.classList.add("is-invalid");
    document.querySelector("#firstNameFeedback").textContent =
      "Please enter your first name.";
    firstInvalid = firstName;
}

 if (email.value.trim() === "") {
    email.classList.add("is-invalid");
    document.querySelector("#emailFeedback").textContent =
      "Please enter your email.";
    if (firstInvalid === null) firstInvalid = email;
  } else if (!email.validity.valid) {
    email.classList.add("is-invalid");
    document.querySelector("#emailFeedback").textContent =
      "Please enter a valid email address.";
    if (firstInvalid === null) firstInvalid = email;
  }


 if (message.value.trim() === "") {
    message.classList.add("is-invalid");
    document.querySelector("#messageFeedback").textContent =
      "Please enter a message.";
    if (firstInvalid === null) firstInvalid = message;
  } else if (message.value.trim().length < 10) {
    message.classList.add("is-invalid");
    document.querySelector("#messageFeedback").textContent =
      "Your message must be at least 10 characters.";
    if (firstInvalid === null) firstInvalid = message;
  }


   if (!consent.checked) {
    consent.classList.add("is-invalid");
    document.querySelector("#consentFeedback").textContent =
      "Please agree to be contacted.";
    if (firstInvalid === null) firstInvalid = consent;
  }

  if (firstInvalid !== null) {
    firstInvalid.focus();
    return;
  }

// - Show a specific message in the feedback div and add is-invalid.
  confirmBox.textContent =
    `Thanks, ${firstName.value.trim()}! Your message has been received.`;
  confirmBox.classList.remove("d-none");

  form.reset();
});
// - Move focus to the first invalid field.
// - Clear errors as the visitor corrects a field (input event).
firstName.addEventListener("input", function () {
  firstName.classList.remove("is-invalid");
  document.querySelector("#firstNameFeedback").textContent = "";
});

email.addEventListener("input", function () {
  email.classList.remove("is-invalid");
  document.querySelector("#emailFeedback").textContent = "";
});

message.addEventListener("input", function () {
  message.classList.remove("is-invalid");
  document.querySelector("#messageFeedback").textContent = "";
});

consent.addEventListener("input", function () {
  consent.classList.remove("is-invalid");
  document.querySelector("#consentFeedback").textContent = "";
});
// - When valid: show "Thanks, <first name>! ..." in #confirmBox using
//   textContent, remove d-none, and reset the form. No alert().
