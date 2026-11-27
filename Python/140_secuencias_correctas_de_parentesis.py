def numero_catalan(n):
    c = 1
    k = 0
    while k < n:
        c = c * 2 * (2 * k + 1) // (k + 2)
        k = k + 1
    return c


datos = input().split()
n = int(datos[0])
print(numero_catalan(n))
