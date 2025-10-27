const btn = document.querySelector('.changeColorBtn');

btn.addEventListener('click', async () => {
  
  await pickColor();
});

async function pickColor() {
  try {
    const eyeDropper = new EyeDropper();
    const { sRGBHex } = await eyeDropper.open(); 
    console.log("Selected color:", sRGBHex);

    const colorGrid = document.querySelector('.colorgrid');
    const colorValue = document.querySelector('.colorvalue');
    colorGrid.style.backgroundColor = sRGBHex;
    colorValue.textContent = sRGBHex;
    try{
      await navigator.clipboard.writeText(sRGBHex);
    }catch(err){
      console.log(err);
    }
  }catch (err) {
    if (err.name === "AbortError") {
      console.log("User canceled the color selection.");
    } else {
      console.error(err);
    }
  }
}
