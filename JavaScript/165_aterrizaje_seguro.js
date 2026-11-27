var datos = input().trim().split(/\s+/);
var masa = parseFloat(datos[0]);
var combustible = parseFloat(datos[1]);
var altura = parseFloat(datos[2]);
var velocidad = parseFloat(datos[3]);

var lineas = input().trim().split(/\s+/);
var tasas = [];
var i = 0;
while (i < lineas.length) {
    tasas.push(parseFloat(lineas[i]));
    i = i + 1;
}

var radio_luna = 1737100;
var gravedad = 1.622;
var escape = 2800;
var dt = 0.1;
var tiempo = 0;

while (altura > 0) {
    var indice = Math.floor(tiempo / 10);
    var tasa = 0;
    if (indice < tasas.length && combustible > 0) {
        tasa = tasas[indice];
    }

    var usado = tasa * dt;
    if (usado > combustible) {
        usado = combustible;
    }
    var tasa_real = usado / dt;

    var masa_actual = masa + combustible;
    var proporcion = radio_luna / (radio_luna + altura);
    var gravedad_actual = gravedad * proporcion * proporcion;

    velocidad = velocidad + (gravedad_actual - escape * tasa_real / masa_actual) * dt;
    combustible = combustible - usado;
    altura = altura - velocidad * dt;
    tiempo = tiempo + dt;
}

output(Math.round(velocidad) + "\n");
