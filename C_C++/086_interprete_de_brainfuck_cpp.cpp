#include <iostream>
#include <string>
#include <vector>
#include <map>
using namespace std;

int main() {
    string linea;
    string programa = "";
    getline(cin, linea);

    int i = 0;
    while (i < linea.size()) {
        char c = linea[i];
        if (c == '+' || c == '-' || c == '<' || c == '>' ||
            c == '[' || c == ']' || c == ',' || c == '.' ||
            c == ';' || c == ':') {
            programa = programa + c;
        }
        i = i + 1;
    }

    vector<long long> numeros;
    long long x;
    while (cin >> x) {
        numeros.push_back(x);
    }

    vector<int> saltos(programa.size(), 0);
    vector<int> pila;
    i = 0;
    while (i < programa.size()) {
        if (programa[i] == '[') {
            pila.push_back(i);
        }
        if (programa[i] == ']') {
            int j = pila[pila.size() - 1];
            pila.pop_back();
            saltos[i] = j;
            saltos[j] = i;
        }
        i = i + 1;
    }

    map<long long, long long> cinta;
    long long p = 0;
    int ni = 0;
    vector<string> salida;
    int ip = 0;

    while (ip < programa.size()) {
        char c = programa[ip];
        if (c == '>') {
            p = p + 1;
        } else if (c == '<') {
            p = p - 1;
        } else if (c == '+') {
            cinta[p] = cinta[p] + 1;
        } else if (c == '-') {
            cinta[p] = cinta[p] - 1;
        } else if (c == ';') {
            if (ni < numeros.size()) {
                cinta[p] = numeros[ni];
            } else {
                cinta[p] = 0;
            }
            ni = ni + 1;
        } else if (c == ',') {
            if (ni < numeros.size()) {
                cinta[p] = numeros[ni];
            } else {
                cinta[p] = 0;
            }
            ni = ni + 1;
        } else if (c == ':') {
            salida.push_back(to_string(cinta[p]));
        } else if (c == '.') {
            char letra = (char)cinta[p];
            string texto(1, letra);
            salida.push_back(texto);
        } else if (c == '[') {
            if (cinta[p] == 0) {
                ip = saltos[ip];
            }
        } else if (c == ']') {
            if (cinta[p] != 0) {
                ip = saltos[ip];
            }
        }
        ip = ip + 1;
    }

    i = 0;
    while (i < salida.size()) {
        if (i > 0) {
            cout << " ";
        }
        cout << salida[i];
        i = i + 1;
    }
    cout << endl;
    return 0;
}
