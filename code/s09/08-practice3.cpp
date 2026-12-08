#include <iostream>
#include <vector>
using namespace std;

struct Term { int coeff, exp; };

int main() {
    vector<Term> p = {{2,2},{3,1},{1,0}}, q = {{1,1},{4,0}};
    int deg = p[0].exp + q[0].exp;
    vector<int> c(deg + 1, 0);
    for (auto &a : p)
        for (auto &b : q)
            c[a.exp + b.exp] += a.coeff * b.coeff;   // O(n1 * n2)
    bool first = true;
    for (int e = deg; e >= 0; e--) {
        if (c[e] == 0) continue;
        if (!first) cout << " + ";
        cout << c[e];
        if (e > 1) cout << "x^" << e; else if (e == 1) cout << "x";
        first = false;
    }
    cout << "\n";
}
