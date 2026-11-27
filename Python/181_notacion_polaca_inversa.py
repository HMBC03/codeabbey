def raiz_entera(numero):
    if numero < 0:
        raise ValueError("numero negativo")
    if numero == 0:
        return 0
    r = numero
    while r * r > numero:
        r = (r + numero // r) // 2
    return r


fichas = input().split()
pila = []

i = 0
while i < len(fichas):
    ficha = fichas[i]

    if ficha == "sqrt":
        valor = pila[len(pila) - 1]
        pila.pop()
        pila.append(raiz_entera(valor))
    elif ficha == "add" or ficha == "sub" or ficha == "mul" or ficha == "div" or ficha == "mod":
        b = pila[len(pila) - 1]
        pila.pop()
        a = pila[len(pila) - 1]
        pila.pop()

        if ficha == "add":
            resultado = a + b
        elif ficha == "sub":
            resultado = a - b
        elif ficha == "mul":
            resultado = a * b
        elif ficha == "div":
            resultado = a // b
        else:
            resultado = a % b

        pila.append(resultado)
    else:
        pila.append(int(ficha))

    i = i + 1

print(pila[0])
