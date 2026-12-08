#include <iostream>
#include <vector>
using namespace std;

struct Element { int i, j, x; };

int main() {
    int m = 5, n = 6;
    vector<Element> a = {{1,4,3},{2,2,8},{2,6,10},{4,1,4},{4,3,2},{5,5,1}};
    vector<int> cnt(n + 2, 0), start(n + 2, 0);
    for (auto &e : a) cnt[e.j]++;                 // elements per column
    for (int c = 2; c <= n; c++) start[c] = start[c - 1] + cnt[c - 1];
    vector<Element> t(a.size());
    for (auto &e : a) t[start[e.j]++] = {e.j, e.i, e.x};
    cout << n << " " << m << " " << t.size() << "\n";
    for (auto &e : t) cout << e.i << " " << e.j << " " << e.x << "\n";
}
