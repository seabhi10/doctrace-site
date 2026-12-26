(function () {
  var header = document.querySelector(".site-header");
  var button = document.querySelector(".menu-button");
  var mobile = document.getElementById("mobile-nav");
  if (!header || !button || !mobile) return;

  function setOpen(open) {
    header.classList.toggle("is-open", open);
    button.setAttribute("aria-expanded", open ? "true" : "false");
    button.textContent = open ? "Close" : "Menu";
    mobile.hidden = !open;
  }

  setOpen(false);
  button.addEventListener("click", function () {
    setOpen(button.getAttribute("aria-expanded") !== "true");
  });
})();
