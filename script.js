window.addEventListener("scroll",function(){
document.getElementById("navbar").classList.toggle("scrolled",window.scrollY>50);
});

const text=["Web Developer","Database Engineer","Network Enthusiast"];
let i=0,j=0,current="",isDeleting=false;

function type(){
current=text[i];
document.getElementById("typing").textContent=current.substring(0,j);

if(!isDeleting && j++===current.length){
isDeleting=true;
setTimeout(type,1000);
}
else if(isDeleting && j--===0){
isDeleting=false;
i=(i+1)%text.length;
}
setTimeout(type,isDeleting?50:100);
}
type();