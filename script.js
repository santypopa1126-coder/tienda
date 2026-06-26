let productos =
JSON.parse(localStorage.getItem("productos")) || [];

let ventas =
JSON.parse(localStorage.getItem("ventas")) || [];

let historial =
JSON.parse(localStorage.getItem("historial")) || [];

let total =
Number(localStorage.getItem("total")) || 0;





function guardar(){


localStorage.setItem(
"productos",
JSON.stringify(productos)
);


localStorage.setItem(
"ventas",
JSON.stringify(ventas)
);


localStorage.setItem(
"historial",
JSON.stringify(historial)
);



localStorage.setItem(
"total",
total
);


}







function agregar(){



let nuevo={


codigo:codigo.value,


nombre:nombre.value,


precio:Number(precio.value),


cantidad:Number(cantidad.value)


};





if(
nuevo.codigo=="" ||
nuevo.nombre=="" ||
nuevo.precio<=0 ||
nuevo.cantidad<=0
){

alert("Completa todos los datos");

return;

}






if(productos.some(p=>p.codigo==nuevo.codigo)){


alert("Código ya existe");


return;

}




productos.push(nuevo);



guardar();

limpiar();

mostrar();


}








function limpiar(){


codigo.value="";

nombre.value="";

precio.value="";

cantidad.value="";

}








function vender(i){


if(productos[i].cantidad<=0){


alert("Sin stock");


return;

}



productos[i].cantidad--;





ventas.push({


producto:productos[i].nombre,


precio:productos[i].precio,


fecha:new Date().toLocaleString()


});




total+=productos[i].precio;



guardar();

mostrar();


}







function aumentar(i){


productos[i].cantidad++;


guardar();

mostrar();


}







function disminuir(i){


if(productos[i].cantidad>0)

productos[i].cantidad--;



guardar();

mostrar();


}







function eliminar(i){


if(confirm("¿Eliminar producto?")){


productos.splice(i,1);


guardar();

mostrar();


}


}








function nuevoDia(){



if(ventas.length==0){

alert("No hay ventas");

return;

}




historial.push({


fecha:new Date().toLocaleDateString(),

hora:new Date().toLocaleTimeString(),

ventas:ventas.length,

total:total


});




ventas=[];

total=0;


guardar();

mostrar();


}







function reiniciarDia(){


ventas=[];

total=0;


guardar();

mostrar();


}







function reiniciarTodo(){


if(confirm("¿Borrar todo?")){


productos=[];

ventas=[];

historial=[];

total=0;


guardar();

mostrar();


}

}








function buscarProducto(){



let texto=
buscar.value.toLowerCase();



document.querySelectorAll("#tabla tr")
.forEach(fila=>{


fila.style.display =
fila.innerText
.toLowerCase()
.includes(texto)
?""
:"none";


});


}








function mostrar(){


let tabla =
document.getElementById("tabla");


tabla.innerHTML="";



productos.forEach((p,i)=>{


tabla.innerHTML += `


<tr>

<td>${p.codigo}</td>

<td>${p.nombre}</td>

<td>$${p.precio}</td>

<td>${p.cantidad}</td>


<td>


<button class="vender"
onclick="vender(${i})">

Vender

</button>



<button class="stock-btn"
onclick="aumentar(${i})">

+

</button>



<button class="stock-btn"
onclick="disminuir(${i})">

-

</button>



<button class="eliminar"
onclick="eliminar(${i})">

X

</button>


</td>


</tr>


`;


});





// TOTAL CORREGIDO

document.getElementById("total").innerHTML =
total;






let ventasDiv =
document.getElementById("ventas");


ventasDiv.innerHTML="";



ventas.forEach(v=>{


ventasDiv.innerHTML += `


<p>

🛒 ${v.producto}

<br>

💵 $${v.precio}

<br>

🕒 ${v.fecha}

</p>


`;

});








// HISTORIAL CORREGIDO


let historialDiv =
document.getElementById("historial");


historialDiv.innerHTML="";



if(historial.length == 0){


historialDiv.innerHTML = `

<p>

No hay días guardados todavía

</p>

`;



}else{


historial.forEach(h=>{


historialDiv.innerHTML += `


<div class="dia">


📅 ${h.fecha}

<br>

⏰ ${h.hora}

<br>

🛒 Ventas: ${h.ventas}

<br>

💰 Total:
$${h.total}


</div>


`;

});


}


}







total.innerHTML=total;





ventasDiv.innerHTML="";



ventas.forEach(v=>{


ventasDiv.innerHTML+=`


<p>

🛒 ${v.producto}

<br>

💵 $${v.precio}

<br>

🕒 ${v.fecha}

</p>


`;

});







historialDiv.innerHTML="";



historial.forEach(h=>{


historialDiv.innerHTML+=`


<div class="dia">


📅 ${h.fecha}

<br>

⏰ ${h.hora}

<br>

🛒 Ventas: ${h.ventas}

<br>

💰 $${h.total}


</div>


`;

});





mostrar();