n = int(input())
res = ""
i = 0
while i < n:
    try:
        cadena = input()
    except EOFError:
        cadena = ""
    pila = []
    tope = 0
    correcto = True
    j = 0
    while j < len(cadena):
        c = cadena[j]
        if c == "(" or c == "[" or c == "{" or c == "<":
            pila.append(c)
            tope = tope + 1
        elif c == ")" or c == "]" or c == "}" or c == ">":
            if tope == 0:
                correcto = False
                break
            abierto = pila[tope - 1]
            if c == ")" and abierto != "(":
                correcto = False
                break
            if c == "]" and abierto != "[":
                correcto = False
                break
            if c == "}" and abierto != "{":
                correcto = False
                break
            if c == ">" and abierto != "<":
                correcto = False
                break
            tope = tope - 1
        j = j + 1
    if tope > 0:
        correcto = False
    if i > 0:
        res = res + " "
    if correcto:
        res = res + "1"
    else:
        res = res + "0"
    i = i + 1
print(res)
