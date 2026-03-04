document.addEventListener("DOMContentLoaded", function () {
  var randomButton = document.getElementById("random-poem");
  if (!randomButton) return;

  randomButton.addEventListener("click", function () {
    var totalPoems = 6;
    var index = Math.floor(Math.random() * totalPoems) + 1;
    window.location.href = "poem-" + index + ".html";
  });
});

