import urllib.request

url = "https://www.codeabbey.com/data/db-ip.txt"
respuesta = urllib.request.urlopen(url)
texto = respuesta.read().decode()
datos = texto.splitlines()

inicios = []
fines = []
paises = []

i = 0
while i < len(datos):
    linea = datos[i]
    partes = linea.split()
    if len(partes) == 3:
        inicio = int(partes[0], 36)
        fin = inicio + int(partes[1], 36)
        inicios.append(inicio)
        fines.append(fin)
        paises.append(partes[2])
    i = i + 1

n = int(input())

resultado = []
i = 0
while i < n:
    ip = int(input().strip(), 36)

    bajo = 0
    alto = len(inicios) - 1
    posicion = -1

    while bajo <= alto:
        medio = (bajo + alto) // 2
        if inicios[medio] <= ip:
            posicion = medio
            bajo = medio + 1
        else:
            alto = medio - 1

    if posicion >= 0 and ip <= fines[posicion]:
        resultado.append(paises[posicion])
    else:
        resultado.append("unknown")

    i = i + 1

salida = ""
i = 0
while i < len(resultado):
    if i > 0:
        salida = salida + " "
    salida = salida + resultado[i]
    i = i + 1

print(salida)
