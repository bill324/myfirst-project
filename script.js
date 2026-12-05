const welcomeButton = document.getElementById("welcome-button");
const welcomeMessage = document.getElementById("welcome-message");

welcomeButton.addEventListener("click", function () {
  welcomeMessage.hidden = false;
  window.alert("欢迎来到我的个人网页！");
});
