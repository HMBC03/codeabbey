n = int(input())
datos = input().split()
total = 0
i = 0
while i < n:
    total = total + int(datos[i])
    i = i + 1
print(total)
