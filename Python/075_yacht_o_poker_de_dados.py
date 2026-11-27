def clasificar(dados):
    conteos = []
    cara = 1
    while cara <= 6:
        cont = 0
        i = 0
        while i < len(dados):
            if dados[i] == cara:
                cont = cont + 1
            i = i + 1
        if cont > 0:
            conteos.append(cont)
        cara = cara + 1
    i = 0
    while i < len(conteos):
        j = i + 1
        while j < len(conteos):
            if conteos[j] > conteos[i]:
                aux = conteos[i]
                conteos[i] = conteos[j]
                conteos[j] = aux
            j = j + 1
        i = i + 1
    if len(conteos) == 1 and conteos[0] == 5:
        return "yacht"
    if len(conteos) == 2 and conteos[0] == 4 and conteos[1] == 1:
        return "four"
    if len(conteos) == 2 and conteos[0] == 3 and conteos[1] == 2:
        return "full-house"
    if len(conteos) == 3 and conteos[0] == 3 and conteos[1] == 1:
        return "three"
    if len(conteos) == 3 and conteos[0] == 2 and conteos[1] == 2:
        return "two-pairs"
    if len(conteos) == 4 and conteos[0] == 2:
        return "pair"
    i = 0
    while i < len(dados):
        j = i + 1
        while j < len(dados):
            if dados[j] < dados[i]:
                aux = dados[i]
                dados[i] = dados[j]
                dados[j] = aux
            j = j + 1
        i = i + 1
    if len(dados) == 5:
        if dados[0] == 1 and dados[1] == 2 and dados[2] == 3 and dados[3] == 4 and dados[4] == 5:
            return "small-straight"
        if dados[0] == 2 and dados[1] == 3 and dados[2] == 4 and dados[3] == 5 and dados[4] == 6:
            return "big-straight"
    return "none"


n = int(input())
res = []
caso = 0
while caso < n:
    partes = input().split()
    dados = []
    i = 0
    while i < len(partes):
        dados.append(int(partes[i]))
        i = i + 1
    res.append(clasificar(dados))
    caso = caso + 1
print(" ".join(res))
