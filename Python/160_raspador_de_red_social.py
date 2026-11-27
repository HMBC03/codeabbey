import urllib.request

INICIO = "https://codeabbey.github.io/social-network/"
MAXIMO = 1500


def descargar(url):
    peticion = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0"})
    with urllib.request.urlopen(peticion, timeout=30) as respuesta:
        html = respuesta.read().decode("utf-8", errors="replace")
    return html


def quitar_etiquetas(texto):
    nuevo = ""
    dentro = False
    i = 0
    while i < len(texto):
        c = texto[i]
        if c == "<":
            dentro = True
        else:
            if c == ">":
                dentro = False
            else:
                if not dentro:
                    nuevo = nuevo + c
        i = i + 1
    return nuevo


def buscar_nombre(html):
    inicio = html.find("<h1>")
    if inicio < 0:
        return ""
    inicio = inicio + 4
    fin = html.find("</h1>", inicio)
    if fin < 0:
        return ""
    interior = html[inicio:fin]
    nombre = quitar_etiquetas(interior)
    nombre = nombre.strip()
    return nombre


def buscar_fortuna(html):
    pos = 0
    while True:
        marca = html.find("Net worth:", pos)
        if marca < 0:
            return 0
        pos = marca + 10
        while pos < len(html) and html[pos].isspace():
            pos = pos + 1
        if pos < len(html) and html[pos] == "$":
            break
        if pos >= len(html):
            return 0
    pos = pos + 1
    cifras = ""
    while pos < len(html):
        c = html[pos]
        if c.isdigit() or c == "'" or c == "," or c == ".":
            if c.isdigit():
                cifras = cifras + c
            pos = pos + 1
        else:
            break
    if cifras == "":
        return 0
    return int(cifras)


def buscar_enlaces(html):
    enlaces = []
    pos = 0
    while True:
        pos = html.find('href="', pos)
        if pos < 0:
            break
        inicio = pos + 6
        fin = html.find('"', inicio)
        if fin < 0:
            break
        enlace = html[inicio:fin]
        if len(enlace) > 7:
            if enlace[0] == "." and enlace[1] == "/" and enlace[-5:] == ".html":
                enlaces.append(enlace)
        pos = fin + 1
    return enlaces


def esta_en_lista(lista, valor):
    i = 0
    while i < len(lista):
        if lista[i] == valor:
            return True
        i = i + 1
    return False


def principal():
    objetivo = input().strip().lower()
    visitados = []
    cola = [INICIO]
    pos_cola = 0
    total = 0
    paginas = 0

    while pos_cola < len(cola) and paginas < MAXIMO:
        url = cola[pos_cola]
        pos_cola = pos_cola + 1
        if esta_en_lista(visitados, url):
            continue
        visitados.append(url)

        try:
            html = descargar(url)
        except Exception:
            continue

        nombre = buscar_nombre(html)
        fortuna = buscar_fortuna(html)
        paginas = paginas + 1

        partes = nombre.split()
        if len(partes) > 0:
            apellido = partes[len(partes) - 1].lower()
        else:
            apellido = ""
        if apellido == objetivo:
            total = total + fortuna

        enlaces = buscar_enlaces(html)
        corte = url.rfind("/")
        base = url[:corte + 1]
        j = 0
        while j < len(enlaces):
            siguiente = base + enlaces[j][2:]
            if not esta_en_lista(visitados, siguiente):
                cola.append(siguiente)
            j = j + 1

    print(total)


if __name__ == "__main__":
    principal()
