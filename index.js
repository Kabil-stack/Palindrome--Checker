const input = document.getElementById("value");

function reversetext(str) {
  return str.split("").reverse().join("");
}
function checkpalindrome() {
  const check = input.value;
  const revtext = reversetext(check);
  if (check === revtext) {
    alert("P A L I N D R O M E");
  } else {
    alert("NOT Palindrome");
  }

  input.value = "";
}
