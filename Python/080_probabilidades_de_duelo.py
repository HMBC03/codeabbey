n = int(input())
res = []
caso = 0
while caso < n:
    datos = input().split()
    pa = int(datos[0])
    pb = int(datos[1])
    numerador = 10000 * pa
    denominador = 10000 - (100 - pa) * (100 - pb)
    porcentaje = (2 * numerador + denominador) // (2 * denominador)
    res.append(str(porcentaje))
    caso = caso + 1
print(" ".join(res))
