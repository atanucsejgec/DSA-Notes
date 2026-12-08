#include <iostream>
#include <vector>
using namespace std;

long long ways(int n, vector<long long> &memo) {
    if (n <= 1) return 1;                 // 0 or 1 step: one way
    if (memo[n] != -1) return memo[n];
    return memo[n] = ways(n - 1, memo) + ways(n - 2, memo);
}

int main() {
    int n = 30;
    vector<long long> memo(n + 1, -1);
    cout << "ways(" << n << ") = " << ways(n, memo) << endl;
    return 0;
}
