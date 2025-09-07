const toggleButton=
  document.getElementById("toggle");
  

window.addEventListener("load", () => {
  const saveTheme =localStorage.getItem("themeChange") || "light";
  document.documentElement.classList.add(saveTheme);

})

toggleButton.addEventListener("click",()=>{
  if(document.documentElement.classList.contains("dark")){
    document.documentElement.classList.replace("dark", "light");
    localStorage.setItem("themeChange","light")
  }
  else{
    document.documentElement.classList.replace("light", "dark");
    localStorage.setItem("themeChange","dark")

  }
} );