def calcular_saltos(prog):
    saltos = []
    i = 0
    while i < len(prog):
        saltos.append(-1)
        i = i + 1
    pila = []
    i = 0
    while i < len(prog):
        if prog[i] == "[":
            pila.append(i)
        elif prog[i] == "]":
            j = pila.pop()
            saltos[i] = j
            saltos[j] = i
        i = i + 1
    return saltos


def interpretar(prog, nums, saltos):
    cinta = {}
    p = 0
    ip = 0
    ni = 0
    out = []
    while ip < len(prog):
        c = prog[ip]
        if c == ">":
            p = p + 1
        elif c == "<":
            p = p - 1
        elif c == "+":
            valor = cinta.get(p, 0)
            cinta[p] = valor + 1
        elif c == "-":
            valor = cinta.get(p, 0)
            cinta[p] = valor - 1
        elif c == ";":
            if ni < len(nums):
                cinta[p] = nums[ni]
            else:
                cinta[p] = 0
            ni = ni + 1
        elif c == ":":
            out.append(str(cinta.get(p, 0)))
        elif c == ".":
            out.append(chr(cinta.get(p, 0)))
        elif c == ",":
            if ni < len(nums):
                cinta[p] = nums[ni]
            else:
                cinta[p] = 0
            ni = ni + 1
        elif c == "[":
            if cinta.get(p, 0) == 0:
                ip = saltos[ip]
        elif c == "]":
            if cinta.get(p, 0) != 0:
                ip = saltos[ip]
        ip = ip + 1
    return out


lineas = []
try:
    while True:
        lineas.append(input())
except EOFError:
    pass

if len(lineas) > 0:
    texto = lineas[0]
else:
    texto = ""

prog = ""
i = 0
while i < len(texto):
    c = texto[i]
    if c in "+-<>[],.;:":
        prog = prog + c
    i = i + 1

nums = []
if len(lineas) > 1:
    datos = lineas[1].split()
    i = 0
    while i < len(datos):
        nums.append(int(datos[i]))
        i = i + 1

saltos = calcular_saltos(prog)
out = interpretar(prog, nums, saltos)

salida = ""
i = 0
while i < len(out):
    if i > 0:
        salida = salida + " "
    salida = salida + out[i]
    i = i + 1
print(salida)
