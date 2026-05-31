

//Variables
const carrito = document.querySelector("#carrito");
const contenedorCarrito = document.querySelector("#lista-carrito tbody"); //Aquí se agregan los cursos al tbody de la tabla
const vaciarCarritoBtn = document.querySelector("#vaciar-carrito"); //Limpia el carrito de cursos
const listaCursos = document.querySelector("#lista-cursos"); //Contiene información de todos los curso y el botón de envío al carrito
let articulosCarrito = []; //let porque va a ir cambiando

cargarEventListeners();
function cargarEventListeners() {
  listaCursos.addEventListener("click", agregarCurso); //Si hacemos click en cualquier zona dispara el evento

  //Elimina cursos del carrito
  carrito.addEventListener('click', eliminarCurso);

  //Muestra los cursos del localStorage
  document.addEventListener('DOMContentLoaded', () => {
    articulosCarrito = JSON.parse(localStorage.getItem('carrito')) || [];
    carritoHTML();
  });

  //Vaciar el carrito
  vaciarCarritoBtn.addEventListener('click', () => {
    articulosCarrito = []; //vaciamos el carrito
    limpiarHTML(); //Limpiamos el HTML
  });
}

//Funciones
function agregarCurso(e) {
  e.preventDefault(); //Para evitar el salto hacia arriba porque no hay enlaces

  if (e.target.classList.contains("agregar-carrito")) {
    //Limita el evento a cualquiera de los botones
    //console.log(e.target) <=Para comprobar que estoy usando el botón
    const cursoSeleccionado = e.target.parentElement.parentElement; //Subimos para seleccionar el elemento "card" que contiene la información de curso
    leerDatosCurso(cursoSeleccionado);
  }
}

function eliminarCurso(e){
  console.log(e.target);

  if(e.target.classList.contains('borrar-curso')){
    //Obtenemos el id del curso que queremos eliminar
    const cursoID = e.target.getAttribute('data-id');

    //Elimina el elemento usando su id con filter
    articulosCarrito = articulosCarrito.filter( curso => curso.id !== cursoID);

    //Reconstruimos el HTML
    carritoHTML();
  }

}


function leerDatosCurso(curso) {
  //Lee los datos del curso seleccionado
  //console.log(curso); <= Comprobamos que estamos seleccionand los cards que nos interesan

  //Creamos un objeto con los datos del curso
  const infoCurso = {
    imagen: curso.querySelector("img").src, //nos interesa solo el source de la imagen
    titulo: curso.querySelector("h4").textContent,
    precio: curso.querySelector(".precio span").textContent, //el precio está en el span contenido en los elementos de clase precio
    id: curso.querySelector('a').getAttribute('data-id'),
    cantidad: 1, //cantidad inicial
  };

  // console.log(infoCurso); <= Comprobamos

  //Revisa si un elemento ya existe en el carrito
  const existe = articulosCarrito.some((curso) => curso.id === infoCurso.id);

  if(existe){
    //Actualizamos la cantidad
    const cursos = articulosCarrito.map( curso =>{
      if(curso.id === infoCurso.id){
        curso.cantidad++;
        return curso;
      } else {
        return curso;
      }
    });
    articulosCarrito = [...cursos];
  } else {
    //Agregamos el curso al carrito
    articulosCarrito = [...articulosCarrito, infoCurso]; //Tomamos una copia del carrito y agregamos nuevo curso
  }
  

  // console.log(articulosCarrito); <= Probamos

  carritoHTML();
}

function carritoHTML() {
  //Construye en el html las filas del carrito

  //Limpia el carrito antes de agregar el acumjlado de cursos
  limpiarHTML();

  //Recorre el carrito y genera el HTML
  articulosCarrito.forEach((curso) => {
    //Se puede aplicar destructuring y reemplazar; por ejemplo, curso.titulo por solo titulo
    // const {imagen, titulo, precio, cantidad, id} = curso;

    const row = document.createElement("tr"); //creamos una fila
    row.innerHTML = `
        <td>
            <img src="${curso.imagen}" width="100">
        </td>
        <td>${curso.titulo}</td>
        <td>${curso.precio}</td>
        <td>${curso.cantidad}</td>
        <td>
            <a href="#" class="borrar-curso" data-id="${curso.id}"> X </a>
        </td>
        `;

    //agregamos al tbody el HTML generado
    contenedorCarrito.appendChild(row);
  });

  //Agregar al carrito de compras
  sincronizarStorage();

}

function sincronizarStorage(){
    localStorage.setItem('carrito', JSON.stringify(articulosCarrito));
}

//Elimina los cursos de Tbody
function limpiarHTML() {
  // contenedorCarrito.innerHTML = ''; <= Forma lenta

  //Forma rápida
  while (contenedorCarrito.firstChild) {
    contenedorCarrito.removeChild(contenedorCarrito.firstChild);
  }
}
