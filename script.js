const dive=document.getElementById("diveButton")
const surfaceV=document.getElementById("surfaceVideo")
const surfaceO=document.getElementById("surfaceOverlay")
const deepV=document.getElementById("deepVideo")
const deepO=document.getElementById("deepOverlay")
const textLayer=document.getElementById("textLayer")
const narrative=document.getElementById("narrativeLine")
const anatomyOverlay=document.getElementById("anatomyOverlay")
const anatomyImage=document.getElementById("anatomyImage")
const animalText=document.getElementById("animalText")
const backButton=document.getElementById("backButton")
const dolphin=document.getElementById("dolphin")
const fish=document.getElementById("fish")

dive.onclick=()=>{
  surfaceV.classList.add("hidden")
  surfaceO.classList.add("hidden")
  deepV.classList.remove("hidden")
  deepO.classList.remove("hidden")
  textLayer.classList.remove("hidden")
  deepV.play()
}

dolphin.onclick=()=>{
  anatomyOverlay.classList.remove("hidden")
  anatomyImage.src="assets/animal1inside.png"
  animalText.textContent="sonar threads the dark; a map made of echoes."
  deepV.pause()
}
fish.onclick=()=>{
  anatomyOverlay.classList.remove("hidden")
  anatomyImage.src="assets/animal2inside.png"
  animalText.textContent="light arranges itself into hunger, then vanishes."
  deepV.pause()
}
backButton.onclick=()=>{
  anatomyOverlay.classList.add("hidden")
  deepV.play()
}

const lines=[
  "depth begins where names dissolve.",
  "breath slows; the current keeps the time.",
  "salt writes its quiet history on your lips.",
  "memory moves sideways like water.",
  "you learn to listen with your whole body."
]
let i=0
function showLine(){
  narrative.classList.remove("active")
  setTimeout(()=>{
    narrative.textContent=lines[i]
    narrative.classList.add("active")
    i=(i+1)%lines.length
  },250)
}
setInterval(showLine,5000);showLine()

document.addEventListener("click",e=>{
  const t=e.target
  if(t.dataset && t.dataset.page){
    window.location.href="pages/"+t.dataset.page+".html"
  }
})

document.addEventListener("mousemove",e=>{
  const x=e.clientX/window.innerWidth*100
  const y=e.clientY/window.innerHeight*100
  const light=document.querySelector(".light")
  if(light){light.style.background=`radial-gradient(1000px 600px at ${x}% ${y}%, rgba(255,255,255,.12), rgba(0,0,0,0) 60%)`}
})

document.querySelectorAll(".creature").forEach(el=>{
  el.addEventListener("click",()=>{
    el.style.animationPlayState="paused"
    el.style.filter="drop-shadow(0 0 16px #8af0ff)"
    setTimeout(()=>{el.style.animationPlayState="running";el.style.filter=""},1600)
  })
})
