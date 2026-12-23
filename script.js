function scrollToSection(id){document.getElementById(id).scrollIntoView({behavior:'smooth'});}
function calculate(){
let p=+phones.value,c=+chargers.value,e=+earphones.value,b=+batteries.value;
let total=p+c+e+b;
result.innerHTML='You found '+total+' forgotten device(s)! Give them a second life.';
devices.innerHTML=total;
}
let a=0,d=0,c=0;
setInterval(()=>{
if(a<1500){a+=15;people.innerHTML=a;}
if(d<5000){d+=50;devices.innerHTML=d;}
if(c<2200){c+=22;co2.innerHTML=c+' kg';}
},40);
function pledge(){
let n=document.getElementById('name').value.trim();
if(n===''){msg.innerHTML='Please enter your name.';return;}
msg.innerHTML='Thank you '+n+' for taking the Green Pledge!';
}
