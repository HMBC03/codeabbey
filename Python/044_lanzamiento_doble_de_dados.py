def lanzar_dado(numero):
    valor = numero % 6
    valor = valor + 1
    return valor


def unir_enteros(lista):
    salida = ""
    i = 0
    while i < len(lista):
        if i > 0:
            salida = salida + " "
        salida = salida + str(lista[i])
        i = i + 1
    return salida


n = int(input())
resultado = []
i = 0
while i < n:
    linea = input().split()
    a = int(linea[0])
    b = int(linea[1])
    res = lanzar_dado(a) + lanzar_dado(b)
    resultado.append(res)
    i = i + 1

print(unir_enteros(resultado))
