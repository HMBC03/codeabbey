conteo = {}
fin = False

while fin == False:
    linea = input().split()
    i = 0
    while i < len(linea):
        palabra = linea[i]
        if palabra == "end":
            fin = True
            break
        if palabra in conteo:
            conteo[palabra] = conteo[palabra] + 1
        else:
            conteo[palabra] = 1
        i = i + 1

repetidas = []
for palabra in conteo:
    if conteo[palabra] > 1:
        repetidas.append(palabra)

i = 0
while i < len(repetidas):
    j = 0
    while j < len(repetidas) - 1 - i:
        if repetidas[j] > repetidas[j + 1]:
            aux = repetidas[j]
            repetidas[j] = repetidas[j + 1]
            repetidas[j + 1] = aux
        j = j + 1
    i = i + 1

print(" ".join(repetidas))
