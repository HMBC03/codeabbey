def euclides_extendido(x, y):
    s_prev = 1
    s_cur = 0
    t_prev = 0
    t_cur = 1

    while y != 0:
        q = x // y
        r = x % y
        s_next = s_prev - q * s_cur
        t_next = t_prev - q * t_cur
        x = y
        y = r
        s_prev = s_cur
        s_cur = s_next
        t_prev = t_cur
        t_cur = t_next

    return [x, s_prev, t_prev]


def mostrar(resultado):
    salida = ""
    i = 0
    while i < len(resultado):
        if i > 0:
            salida = salida + " "
        salida = salida + resultado[i]
        i = i + 1
    print(salida)


linea = input().split()
while len(linea) == 0 or not linea[0].isdigit():
    linea = input().split()
cantidad = int(linea[0])
numeros = linea[1:]
while len(numeros) < 2 * cantidad:
    numeros = numeros + input().split()

resultado = []
i = 0
while i < cantidad:
    x = int(numeros[2 * i])
    y = int(numeros[2 * i + 1])
    valores = euclides_extendido(x, y)
    texto = str(valores[0]) + " " + str(valores[1]) + " " + str(valores[2])
    resultado.append(texto)
    i = i + 1
mostrar(resultado)
