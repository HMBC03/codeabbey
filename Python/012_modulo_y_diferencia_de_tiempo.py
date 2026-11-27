casos = int(input())
i = 0
while i < casos:
    datos = input().split()
    d1 = int(datos[0])
    h1 = int(datos[1])
    m1 = int(datos[2])
    s1 = int(datos[3])
    d2 = int(datos[4])
    h2 = int(datos[5])
    m2 = int(datos[6])
    s2 = int(datos[7])
    t1 = ((d1 * 24 + h1) * 60 + m1) * 60 + s1
    t2 = ((d2 * 24 + h2) * 60 + m2) * 60 + s2
    duracion = t2 - t1
    d = duracion // 86400
    resto = duracion % 86400
    h = resto // 3600
    resto = resto % 3600
    m = resto // 60
    s = resto % 60
    print("(" + str(d) + " " + str(h) + " " + str(m) + " " + str(s) + ") ")
    i = i + 1
