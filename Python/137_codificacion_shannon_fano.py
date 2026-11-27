codigos = {}


def ordenar_items(items):
    i = 0
    while i < len(items):
        mejor = i
        j = i + 1
        while j < len(items):
            letra_j = items[j][0]
            cuenta_j = items[j][1]
            letra_m = items[mejor][0]
            cuenta_m = items[mejor][1]
            if cuenta_j > cuenta_m:
                mejor = j
            else:
                if cuenta_j == cuenta_m and ord(letra_j) < ord(letra_m):
                    mejor = j
            j = j + 1
        if mejor != i:
            aux = items[i]
            items[i] = items[mejor]
            items[mejor] = aux
        i = i + 1


def shannon_fano(items, prefijo):
    pila = []
    pila.append([0, len(items), prefijo])
    while len(pila) > 0:
        rango = pila.pop()
        inicio = rango[0]
        fin = rango[1]
        pre = rango[2]
        largo = fin - inicio

        if largo == 1:
            codigos[items[inicio][0]] = pre
        else:
            if largo > 1:
                total = 0
                k = inicio
                while k < fin:
                    total = total + items[k][1]
                    k = k + 1

                mejor_k = inicio + 1
                min_diff = -1
                acumulado = 0
                k = inicio
                while k < fin - 1:
                    acumulado = acumulado + items[k][1]
                    resto = total - acumulado
                    diff = acumulado - resto
                    if diff < 0:
                        diff = -diff
                    if min_diff < 0 or diff < min_diff:
                        min_diff = diff
                        mejor_k = k + 1
                    k = k + 1

                pila.append([mejor_k, fin, pre + "I"])
                pila.append([inicio, mejor_k, pre + "O"])


def mostrar(items):
    resultado = []
    i = 0
    while i < len(items):
        letra = items[i][0]
        resultado.append(str(ord(letra)) + " " + codigos[letra])
        i = i + 1

    salida = ""
    i = 0
    while i < len(resultado):
        if i > 0:
            salida = salida + " "
        salida = salida + resultado[i]
        i = i + 1
    print(salida)


texto = input()
conteo = {}
i = 0
while i < len(texto):
    c = texto[i]
    if c in conteo:
        conteo[c] = conteo[c] + 1
    else:
        conteo[c] = 1
    i = i + 1

items = []
for c in conteo:
    items.append([c, conteo[c]])

ordenar_items(items)
if len(items) > 0:
    shannon_fano(items, "")
mostrar(items)
