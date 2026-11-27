def josefo(n, k):
    pos = 0
    i = 2
    while i <= n:
        pos = (pos + k) % i
        i = i + 1
    return pos + 1


linea = input().split()
n = int(linea[0])
k = int(linea[1])

print(josefo(n, k))
