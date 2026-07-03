function random() {
    let value = ['Green','Blue','Red']
    return value[Math.floor(Math.random()*value.length)];
}

document.querySelectorAll("h5").forEach(function(tag) {
   tag.addEventListener('click',function() {
    tag.style.color=random()
   }); 
});