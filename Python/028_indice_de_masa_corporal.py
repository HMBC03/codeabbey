def clasificar_imc(peso, altura):
    imc = peso / (altura ** 2)

    if imc < 18.5:
        res = 'under '
    elif imc >= 18.5 and imc < 25.0:
        res = 'normal '
    elif imc >= 25.0 and imc < 30.0:
        res = 'over '
    elif imc > 30.0:
        res = 'obese '
    else:
        res = None

    return res


n = int(input())

i = 0
while i < n:
    datos = input().split()
    peso = float(datos[0])
    altura = float(datos[1])

    res = clasificar_imc(peso, altura)
    if res != None:
        print(res)

    i = i + 1
