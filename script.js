function runCode() {
  const html = document.getElementById("html").value;
  const css = "<style>" + document.getElementById("css").value + "</style>";
  const js = "<script>" + document.getElementById("js").value + "<\/script>";

  const output = document.getElementById("result");
  output.srcdoc = html + css + js;

  // offline save
  localStorage.setItem("html", html);
  localStorage.setItem("css", document.getElementById("css").value);
  localStorage.setItem("js", document.getElementById("js").value);
}

function clearCode() {
  document.getElementById("html").value = "";
  document.getElementById("css").value = "";
  document.getElementById("js").value = "";
  document.getElementById("result").srcdoc = "";
}

// Load saved code on refresh
window.onload = function () {
  if (localStorage.getItem("html")) {
    document.getElementById("html").value = localStorage.getItem("html");
    document.getElementById("css").value = localStorage.getItem("css");
    document.getElementById("js").value = localStorage.getItem("js");
  }
};
