def insertar(raiz, valor):
    nuevo = [None, valor, None]
    if raiz == None:
        return nuevo
    actual = raiz
    while True:
        if valor < actual[1]:
            if actual[0] == None:
                actual[0] = nuevo
                break
            else:
                actual = actual[0]
        else:
            if actual[2] == None:
                actual[2] = nuevo
                break
            else:
                actual = actual[2]
    return raiz


def escribir(raiz):
    salida = ""
    pila = []
    pila.append([0, raiz])
    while len(pila) > 0:
        tarea = pila.pop()
        if tarea[0] == 1:
            salida = salida + tarea[1]
        else:
            actual = tarea[1]
            if actual == None:
                salida = salida + "-"
            else:
                pila.append([1, ")"])
                if actual[2] == None:
                    pila.append([1, "-"])
                else:
                    pila.append([0, actual[2]])
                pila.append([1, "," + str(actual[1]) + ","])
                if actual[0] == None:
                    pila.append([1, "-"])
                else:
                    pila.append([0, actual[0]])
                pila.append([1, "("])
    return salida


n = int(input())
datos = input().split()
valores = []
i = 0
while i < len(datos):
    valores.append(int(datos[i]))
    i = i + 1

raiz = None
i = 0
while i < len(valores):
    raiz = insertar(raiz, valores[i])
    i = i + 1

print(escribir(raiz))
