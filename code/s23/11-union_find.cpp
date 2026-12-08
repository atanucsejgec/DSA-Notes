#include <iostream>
#include <numeric>
#include <vector>
using namespace std;

struct DSU {
    vector<int> parent, sz;
    DSU(int n) : parent(n), sz(n, 1) { iota(parent.begin(), parent.end(), 0); }
    int find(int x) { return parent[x] == x ? x : parent[x] = find(parent[x]); }
    bool unite(int a, int b) {
        a = find(a); b = find(b);
        if (a == b) return false;                    // already together
        if (sz[a] < sz[b]) swap(a, b);
        parent[b] = a; sz[a] += sz[b];
        return true;
    }
};

int main() {
    DSU d(6);
    int comps = 6;
    int e[][2] = {{0,1},{1,2},{3,4},{2,0}};
    for (auto &x : e)
        if (d.unite(x[0], x[1])) comps--;
        else cout << "edge " << x[0] << "-" << x[1] << " makes a cycle\n";
    cout << "components = " << comps << "\n";
}
