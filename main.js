document.addEventListener('DOMContentLoaded', function() {
    const carousel = document.querySelector(".carousel-box");
    const items = document.querySelectorAll(".carousel-item");

    carousel.addEventListener("scroll", () => {
        const center = carousel.scrollLeft + carousel.offsetWidth / 2;

        items.forEach((item) => {
            const itemCenter = item.offsetLeft + item.offsetWidth / 2;
            const distance = Math.abs(center - itemCenter);

            if (distance < item.offsetWidth / 2) {
                item.classList.add("active");
            } else {
                item.classList.remove("active");
            }
        });
    });

    const menutoggle=document.querySelector(".menu");
    const nav=document.querySelector(".nav-c")
    menutoggle.addEventListener("click",() =>{
        nav.classList.toggle("active")
    })
});




var lmges=document.querySelectorAll(".img");
var banner=document.querySelector(".banner");
var titleElement = document.querySelector(".titl");
var h4Element = document.getElementById("h4");
var pElement = document.getElementById("p");
var openBtn=document.querySelector("button");
var closeBtn=document.getElementById("Close");
var model=document.getElementById("modal");
var address=document.getElementById("address");
var story=document.getElementById("story");


   for(let i=0;i<lmges.length;i++){
      lmges[i].addEventListener("click",function(){
        let bak="imges/img"+(i+1)+".jpg";
        //`url('${bak}')`
        banner.style.backgroundImage=`url('${bak}')`;
        banner.style.backgroundSize="cover";
        banner.style.backgroundPosition="center";
        banner.style.backgroundRepeat="no-repeat";

        if(i===0){
            titleElement.textContent="Théodore Géricault";
            h4Element.innerHTML=`<span>18</span><span class=" location fa-solid fa-location-dot">Louver</span><span>Paris</span>`;
            pElement.textContent="A French artist and one of the first figures of the Romantic school in European art. Born in 1791, he emerged at an early age with his bold and emotional style. He was interested in humanitarian and political issues, and his painting  is considered the pinnacle of his work, as it was based on a real disaster and through it he criticized government corruption and mismanagement. Géricault conducted extensive research, interviewed survivors, and painted real corpses from the morgue to produce a shocking and honest work.";
            address.textContent="Medusa's Boat Painting";
            story.textContent="Painted by Théodore Géricault between 1818 and 1819, this painting of the Medusa is currently on display at the Louvre in Paris. This life-saving painting, measuring approximately 16 feet by 23.5 feet, almost takes you along on her doomed journey. The 27-year-old Géricault was inspired by the real-life tragedy of the men aboard a French naval frigate in 1816. They drowned and only 10 of the 150 men survived.";
         
        }else if(i===1){
            titleElement.textContent=" Francisco Goya";
            h4Element.innerHTML=`<span>1814</span><span class=" location fa-solid fa-location-dot">Museo del Prado</span><span>Madrid</span>`;
            pElement.textContent="One of the greatest Spanish painters, he was known for his bold and critical realist style. He served as court painter to the king, but toward the end of his life he became increasingly isolated and influenced by political events. During the French occupation of Spain, Goya witnessed firsthand the atrocities and tragedies he documented in his artwork. Goya was not only an artist, but also a witness to the suffering of his people, and his paintings expose injustice and violence without sugarcoating.";
            address.textContent="Napoleon's armies";
            story.textContent="In 1808, Napoleon's armies invaded Spain and occupied Madrid. Following a popular revolt, the French responded with brutal mass executions of Spanish civilians on May 3, without trial. Artist Francisco Goya was moved by this injustice and painted The Third of May 1808 to immortalize the brutality of the scene. The painting depicts a man in a white shirt facing death with innocence and courage. The story reflects cruelty in the name of power and the resistance of the innocent.";
        }else if(i===2){
            titleElement.textContent="Artemisia Gentileschi";
            h4Element.innerHTML=`<span>1614-1620</span><span class=" location fa-solid fa-location-dot">Galleria degli Uffizi</span><span>Florence</span>`;
            pElement.textContent="One of the most prominent female artists in European history, Artemisia was born in Rome in 1593. She was one of the first women to achieve fame as a painter in an era when the arts were the exclusive domain of men. Her works are characterized by power, drama, and intense emotion, often depicting strong women taking revenge on injustice. For her, the story of Judith is a personal symbol, as Artemisia faced injustice in her own life, and her paintings are a profound expression of anger, justice, and feminine power.";
            address.textContent="Judith and Holofernes";
            story.textContent="In the city of Bethulia, besieged by the Assyrian army, stands Judith, a wise and courageous young widow. She infiltrates the enemy camp and seduces their leader, General Holofernes, with her beauty. During a special feast, when Holofernes is drunk and fast asleep, Judith seizes the opportunity to behead him with her sword and carry him back to her city. Fearing the loss of their leader, the Assyrian army collapses and flees, sparing Bethulia from destruction.";
        }

      })
   }

openBtn.addEventListener("click" ,() =>{
    model.classList.add("open");
});

closeBtn.addEventListener("click" ,() =>{
    model.classList.remove("open");
});






function startCounter(){


   let value=document.querySelectorAll(".num");
   let interval=3000;


   value.forEach((value) => {
    let start=0;
    let end=parseInt(value.getAttribute("data-val"));
    let duration=Math.floor(interval/end);
    let counter=setInterval(function(){
        start+=1;
        value.textContent=start;
        if(start==end){
            clearInterval(counter);
        }
    },duration);
    
   });

   }

   const counterSection=document.getElementById('four');

   const observer=new IntersectionObserver((entries,observer)=>{
    
    entries.forEach(entry=>{
        if(entry.isIntersecting){
            startCounter();
            observer.unobserve(entry.target);
        }
    });

   },{
    threshold:0.5
   });

   if(counterSection){
       observer.observe(counterSection);
   }





    
