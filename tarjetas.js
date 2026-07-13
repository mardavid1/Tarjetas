function crearTerjeta() {
    let contenido = '';
    let divTarjetas = document.getElementById('divTarjetas');

    for (let i = 1; i <= 5; i++) {
        contenido += "<div class='item'>" + i + "</div>";
        console.log(contenido);
        divTarjetas.innerHTML = contenido;
    }
}

function pintarTarjetas() {
    //Obtener componentes
    let txtDesde = document.getElementById('txtDesde');
    let txtHasta = document.getElementById('txtHasta');
    let divTarjetas = document.getElementById('divTarjetas');
    let txtSalto = document.getElementById('txtSalto');


    //Obtener valores y covertirlos a numeros
    let valorDesde = parseInt(txtDesde.value);
    let valorHasta = parseInt(txtHasta.value);
    let valorSalto = parseInt(txtSalto.value);


    //Variable donde almacenamos
    let contenido = '';

    //Creamos las tarjetas 
    for (let i = valorDesde; i <= valorHasta; i+=valorSalto) {
        contenido += "<div class='item'>" + i + "</div>";
    }
    //Pintar las tarjetas
    divTarjetas.innerHTML = contenido;
}