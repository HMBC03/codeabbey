def unir_textos(lista, separador):
    salida = ""
    i = 0
    while i < len(lista):
        if i > 0:
            salida = salida + separador
        salida = salida + lista[i]
        i = i + 1
    return salida


def resolver_cuadratica(a, b, c):
    d = b * b - 4 * a * c
    if d >= 0:
        s = int(round(d ** 0.5))
        x1 = (-b + s) // (2 * a)
        x2 = (-b - s) // (2 * a)
        if x1 < x2:
            aux = x1
            x1 = x2
            x2 = aux
        res = str(x1) + " " + str(x2)
    else:
        s = int(round((-d) ** 0.5))
        re = -b // (2 * a)
        im = s // (2 * a)
        if im < 0:
            im = -im
        res = str(re) + "+" + str(im) + "i " + str(re) + "-" + str(im) + "i"
    return res


n = int(input())
resultado = []
i = 0
while i < n:
    linea = input().split()
    a = int(linea[0])
    b = int(linea[1])
    c = int(linea[2])
    res = resolver_cuadratica(a, b, c)
    resultado.append(res)
    i = i + 1

print(unir_textos(resultado, "; "))
