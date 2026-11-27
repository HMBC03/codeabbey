def cifrar(texto, k):
    nuevo = ""
    i = 0
    while i < len(texto):
        c = texto[i]
        if c >= "A" and c <= "Z":
            valor = ord(c) - ord("A")
            valor = valor - k
            valor = valor % 26
            valor = valor + ord("A")
            nuevo = nuevo + chr(valor)
        else:
            nuevo = nuevo + c
        i = i + 1
    return nuevo


def unir_textos(lista, separador):
    salida = ""
    i = 0
    while i < len(lista):
        if i > 0:
            salida = salida + separador
        salida = salida + lista[i]
        i = i + 1
    return salida


linea = input().split()
n = int(linea[0])
k = int(linea[1])

resultado = []
i = 0
while i < n:
    texto = input()
    nuevo = cifrar(texto, k)
    resultado.append(nuevo)
    i = i + 1

print(unir_textos(resultado, " "))
