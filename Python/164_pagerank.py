def leer_datos():
    datos = []
    while True:
        try:
            linea = input()
        except EOFError:
            break
        partes = linea.split()
        i = 0
        while i < len(partes):
            datos.append(partes[i])
            i = i + 1
    return datos


datos = leer_datos()
if len(datos) > 0:
    n = int(datos[0])
    m = int(datos[1])

    adyacentes = []
    i = 0
    while i < n:
        adyacentes.append([])
        i = i + 1

    pos = 2
    i = 0
    while i < m:
        u = int(datos[pos])
        v = int(datos[pos + 1])
        adyacentes[u].append(v)
        pos = pos + 2
        i = i + 1

    rangos = []
    i = 0
    while i < n:
        rangos.append(100.0)
        i = i + 1

    vuelta = 0
    while vuelta < 100:
        nuevos = []
        i = 0
        while i < n:
            nuevos.append(0.0)
            i = i + 1
        i = 0
        while i < n:
            lista = adyacentes[i]
            if len(lista) > 0:
                porcion = rangos[i] / len(lista)
                j = 0
                while j < len(lista):
                    v = lista[j]
                    nuevos[v] = nuevos[v] + porcion
                    j = j + 1
            else:
                nuevos[i] = nuevos[i] + rangos[i]
            i = i + 1
        rangos = nuevos
        vuelta = vuelta + 1

    resultado = []
    i = 0
    while i < n:
        valor = round(rangos[i])
        resultado.append(str(valor))
        i = i + 1

    salida = ""
    i = 0
    while i < len(resultado):
        if i > 0:
            salida = salida + " "
        salida = salida + resultado[i]
        i = i + 1
    print(salida)
