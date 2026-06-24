let username = prompt("Enter your username:");

if (username === "") {
  console.warn("Warning: Username is empty.");
} else {
  console.log("Login Successful: " + username);
}