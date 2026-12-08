#include <iostream>
#include <set>
using namespace std;

int main() {
    set<int> s = {10, 18, 7, 15, 16, 30, 25, 40, 60, 2, 1, 70};  // a red-black tree inside
    s.erase(16);
    auto it = s.lower_bound(20);              // first key >= 20
    cout << "first key >= 20: " << *it << "\n";
    for (int x : s) cout << x << " ";       // in-order = sorted
    cout << "\n";
    return 0;
}
