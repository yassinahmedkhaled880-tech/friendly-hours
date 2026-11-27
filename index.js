let ho =document.querySelector("#home")
setTimeout(() => {
    ho.style.opacity="1"
}, 2500);
setInterval(function(e) {

    let d = new Date()
 h.innerHTML=d.getSeconds() 
 v.innerHTML=d.getHours()-12
 c.innerHTML=d.getMinutes() 

},1000)
