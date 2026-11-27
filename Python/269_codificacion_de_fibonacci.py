n = int(input())

flujo = ""
i = 0
while i < n:
    flujo = flujo + input().strip()
    i = i + 1

fib = [1, 2]
i = 0
while i < 20:
    fib.append(fib[len(fib) - 1] + fib[len(fib) - 2])
    i = i + 1

texto = ""
suma = 0
k = 0
previo = "0"

i = 0
while i < len(flujo):
    bit = flujo[i]
    if bit == "1" and previo == "1":
        texto = texto + chr(suma)
        suma = 0
        k = 0
        previo = "0"
    else:
        if bit == "1":
            suma = suma + fib[k]
        k = k + 1
        previo = bit
    i = i + 1

print(texto)
