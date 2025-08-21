document.getElementById("loginForm").addEventListener("submit",function (e) {
    e.preventDefault(); 
    document.getElementById("successPopup").style.display="flex";
  });
  document.getElementById("closePopup").addEventListener("click",function () {
    window.location.href="/main/main.html";
  });