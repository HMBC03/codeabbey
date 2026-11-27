suits = ['Clubs', 'Spades', 'Diamonds', 'Hearts']
ranks = ['2', '3', '4', '5', '6', '7', '8', '9', '10',
         'Jack', 'Queen', 'King', 'Ace']

n = int(input())
valores = input().split()

resultado = []
i = 0
while i < n:
    if i >= len(valores):
        break
    v = int(valores[i])
    resultado.append(ranks[v % 13] + "-of-" + suits[v // 13])
    i = i + 1

print(" ".join(resultado))
