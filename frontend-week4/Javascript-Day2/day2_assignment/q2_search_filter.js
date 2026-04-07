const searchInput=document.getElementById("search")
const cards=document.querySelectorAll(".card")
console.log(cards.length)
console.log(cards)
searchInput.addEventListener("input",(e)=>{
    console.log(e.target.value)
    outputcards=""
    let matches=0
    cards.forEach((card)=>{
        
        const title=card.querySelector("h3").textContent
        const des=card.querySelector("p").textContent

        const ismatch=title.toLowerCase().includes(e.target.value.toLowerCase())|| des.toLowerCase().includes(e.target.value.toLowerCase())

        if(ismatch)
        {
            matches++;
            if(card.classList.contains("hidden"))
            {
                card.classList.remove("hidden")
                card.classList.add("show")
            }
            if(!card.classList.contains("show"))
            {
                card.classList.add("show")
            }
            
        }
        else{
            matches--;

            if(card.classList.contains("show"))
            {
                card.classList.remove("show")
                card.classList.add("hidden")
            }
            if(!card.classList.contains("hidden"))
            {
                card.classList.add("hidden")
            }

        }
    })
    if(matches==0)
    {
        document.querySelectorAll("#no-results").classList.remove("hidden")
    }
    
})