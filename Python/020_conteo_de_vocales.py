casos = int(input())
i = 0
while i < casos:
    cadena = input()
    total = 0
    j = 0
    while j < len(cadena):
        c = cadena[j]
        if c == "a" or c == "e" or c == "i" or c == "o" or c == "u" or c == "y":
            total = total + 1
        j = j + 1
    print(total)
    print(" ")
    i = i + 1
