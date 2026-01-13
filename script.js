var btnGenerator = document.querySelector("#btn-generate");
var foxImg = document.querySelector("#fox-img");
var foxFact = document.querySelector("#fox-fact");

btnGenerator.addEventListener("click", async () => {
  
    const imgRes = await axios.get("https://randomfox.ca/floof/");
    const foxImage = imgRes.data.image;

    const factRes = await axios.get("https://api.adviceslip.com/advice");
    const factData = factRes.data.slip.advice;

    foxImg.setAttribute("src", foxImage);
    foxFact.innerHTML = factData;

    console.error("Error fetching data:", error);
    foxFact.innerHTML = "❌ Failed to load data!";
  
});
