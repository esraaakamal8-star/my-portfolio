tsParticles.load("points",{
      fullScreen:{
      enable:false
    },
  particles:{
    number:{
        value:90
    },

    color:{
        value: "#ffffff"
    },

    size:{
        value:{
        min:1,
        max:3
        }
    },
    
    move:{
        enable:true,
        speed:0.6
    },

    opacity:{
      value:0.5
    }
    
  }

})

const name=document.getElementById("name-input")
const goal=document.getElementById("goal-input")
const myButton=document.getElementById("submit-button")
const mistakeMessage=document.getElementById("mistake-message")
const formMessage=document.getElementById("message")


myButton.addEventListener("click",function(event){
  event.preventDefault()
  const nameValue=name.value
  const goalValue=goal.value

  if(nameValue.trim() && goalValue.trim()){
    mistakeMessage.style.display = "none";
    formMessage.textContent=`🎉 Welcome, ${nameValue} ! Your goal ${goalValue} is locked in. Let's build!`
    formMessage.style.display="block"
    myButton.style.background = "linear-gradient(180deg, #18B27B, #06996B)";
    myButton.style.boxShadow = "0 0 12px rgba(27,115,83,.5), 0 0 30px rgba(27,115,83,.3), inset 0 0 8px rgba(255,255,255,.05)";
    myButton.textContent="✓Goal Saved"

    name.value=""
    goal.value=""
  }else{
    myButton.textContent="Save My Goal →"
    myButton.style.background="linear-gradient(135deg, #7C5CFF, #5B3DF5)"
    formMessage.style.display = "none";
    mistakeMessage.textContent = "❌ Oops! Please enter your name and your goal."
    mistakeMessage.style.display="block"
  }
}
)

const goalButton=document.getElementById("goal-button")

goalButton.addEventListener("click",function(){
  const formButton=document.getElementById("form-section").scrollIntoView({
    behavior:"smooth"
  })

})