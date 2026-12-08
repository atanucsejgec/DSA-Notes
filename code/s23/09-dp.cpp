#include <iostream>
#include <vector>
using namespace std;

long calls = 0;
long fibRec(int n) { calls++; return n <= 1 ? n : fibRec(n - 1) + fibRec(n - 2); }

long fibMemo(int n, vector<long> &F) {
    if (n <= 1) return n;
    if (F[n] != -1) return F[n];
    return F[n] = fibMemo(n - 1, F) + fibMemo(n - 2, F);
}

// climbing stairs: ways to climb n steps taking 1 or 2
long climb(int n) {
    long a = 1, b = 1;                 // ways(0), ways(1)
    for (int i = 2; i <= n; i++) { long c = a + b; a = b; b = c; }
    return b;
}

int main() {
    cout << "fibRec(20) = " << fibRec(20) << " using " << calls << " calls\n";
    vector<long> F(51, -1);
    cout << "fibMemo(50) = " << fibMemo(50, F) << "\n";
    cout << "climb(10) = " << climb(10) << "\n";
}
