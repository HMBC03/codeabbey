t = int(input())

resultado = []
i = 0
while i < t:
    linea = input().split()
    rey = linea[0]
    reina = linea[1]
    dx = ord(rey[0]) - ord(reina[0])
    dy = int(rey[1]) - int(reina[1])
    if dx == 0:
        resultado.append("Y")
    else:
        if dy == 0:
            resultado.append("Y")
        else:
            if abs(dx) == abs(dy):
                resultado.append("Y")
            else:
                resultado.append("N")
    i = i + 1

print(" ".join(resultado))
