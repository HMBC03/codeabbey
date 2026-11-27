def contar_unos(valor):
    cont = 0
    while valor > 0:
        if valor % 2 == 1:
            cont = cont + 1
        valor = valor // 2
    return cont


resultado = ""
fin = False

while fin == False:
    linea = input().split()
    i = 0
    while i < len(linea):
        b = int(linea[i])

        if contar_unos(b) % 2 == 0:
            c = chr(b & 127)
            resultado = resultado + c
            if c == ".":
                fin = True
                break

        i = i + 1

print(resultado)
