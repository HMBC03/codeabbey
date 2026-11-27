import math

casos = int(input())
i = 0
while i < casos:
    n = int(input())
    posicion = math.log(n * (5 ** 1 / 2)) / 0.4812
    print(int(posicion), ' ')
    i = i + 1
