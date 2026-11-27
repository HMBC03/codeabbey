t = int(input())

resultado = []
i = 0
while i < t:
    s = int(input())
    a = 1
    while a <= s // 3:
        num = s * (s - 2 * a)
        den = 2 * (s - a)
        if num % den == 0:
            b = num // den
            c = s - a - b
            resultado.append(str(c * c))
            break
        a = a + 1
    i = i + 1

print(" ".join(resultado))
