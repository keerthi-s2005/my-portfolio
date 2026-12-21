const activePalette={"slug":"nova","name":"Nova","swatch":"#f87a9c","bg":"#0b070f","wave":["#8530f5","#e34589","#ff791e","#f45588","#8a2aff","#ff984d"],"spark":"#ffbb91"}
function updatePaint(){
 document.documentElement.dataset.palette=activePalette.slug
 document.querySelector('meta[name="theme-color"]').content=activePalette.bg
 document.documentElement.style.setProperty('--current-tone',activePalette.swatch)
}
updatePaint()
