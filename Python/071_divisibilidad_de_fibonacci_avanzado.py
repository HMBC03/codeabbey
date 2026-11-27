def fib(n, m):
    if n == 0:
        return 0, 1 % m
    bits = []
    while n > 0:
        bits.append(n % 2)
        n = n // 2
    a = 0
    b = 1 % m
    i = len(bits) - 1
    while i >= 0:
        bit = bits[i]
        c = a * ((2 * b - a) % m) % m
        d = (a * a + b * b) % m
        if bit == 0:
            a = c
            b = d
        else:
            a = d
            b = (c + d) % m
        i = i - 1
    return a, b

def factorizar(n):
    factores = {}
    d = 2
    while d * d <= n:
        while n % d == 0:
            if d in factores:
                factores[d] = factores[d] + 1
            else:
                factores[d] = 1
            n = n // d
        if d == 2:
            d = 3
        else:
            d = d + 2
    if n > 1:
        if n in factores:
            factores[n] = factores[n] + 1
        else:
            factores[n] = 1
    return factores

def rango_primo(p):
    if p == 2:
        return 3
    if p == 5:
        return 5
    if p % 5 == 1 or p % 5 == 4:
        n = p - 1
    else:
        n = p + 1
    factores = factorizar(n)
    for q in factores:
        while n % q == 0 and fib(n // q, p)[0] == 0:
            n = n // q
    return n

def rango_potencia(p, e):
    n = rango_primo(p)
    m = p ** e
    while fib(n, m)[0] != 0:
        n = n * p
    return n

def mcd(a, b):
    while b != 0:
        aux = a % b
        a = b
        b = aux
    return a

def rango(m):
    resultado = 1
    factores = factorizar(m)
    for p in factores:
        e = factores[p]
        r = rango_potencia(p, e)
        g = mcd(resultado, r)
        resultado = resultado * r // g
    return resultado

cantidad = int(input())
datos = input().split()
divisores = []
i = 0
while i < len(datos):
    divisores.append(int(datos[i]))
    i = i + 1

resultados = []
i = 0
while i < cantidad and i < len(divisores):
    resultados.append(str(rango(divisores[i])))
    i = i + 1

salida = ""
i = 0
while i < len(resultados):
    if i > 0:
        salida = salida + " "
    salida = salida + resultados[i]
    i = i + 1
print(salida)
