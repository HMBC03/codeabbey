datos = []
while True:
    try:
        linea = input()
    except EOFError:
        break
    partes = linea.split()
    j = 0
    while j < len(partes):
        datos.append(partes[j])
        j = j + 1
x = int(datos[0])
signos = []
valores = []
i = 1
while i < len(datos):
    signos.append(datos[i])
    valores.append(int(datos[i + 1]))
    i = i + 2
m = valores[len(valores) - 1]
x = x % m
i = 0
while i < len(signos) - 1:
    if signos[i] == "+":
        x = (x + valores[i]) % m
    else:
        x = (x * valores[i]) % m
    i = i + 1
print(x)
