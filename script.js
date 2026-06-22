showTrips();


function saveTrip(){

let place=
document
.getElementById(
"place"
).value;

let days=
document
.getElementById(
"days"
).value;

let budget=
document
.getElementById(
"budget"
).value;


if(
place==""
){

alert(
"Fill details"
);

return;

}


let trip={

place,

days,

budget

};


localStorage
.setItem(

Date.now(),

JSON.stringify(
trip
)

);

showTrips();

}


function showTrips(){

let saved=
document
.getElementById(
"saved"
);

saved.innerHTML="";


for(

let i=0;

i<
localStorage.length;

i++

){

let key=
localStorage.key(i);

let data=

JSON.parse(

localStorage
.getItem(key)

);


saved.innerHTML+=`

<div
class="trip">

<h3>

${data.place}

</h3>

<p>

Days:
${data.days}

</p>

<p>

Budget:
₹${data.budget}

</p>

</div>

`;

}

}



function filterCards(){

let value=

document
.getElementById(
"filter"
).value;


let cards=

document
.querySelectorAll(
".card"
);


cards
.forEach(

card=>{

if(

value=="All"

||

card
.classList
.contains(
value
)

)

card.style.display=
"block";

else

card.style.display=
"none";

}

);

}



function toggleMode(){

document.body
.classList
.toggle(
"dark"
);

}