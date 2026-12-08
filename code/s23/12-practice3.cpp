#include <iostream>
#include <vector>
using namespace std;

int lowerBound(const vector<int> &a, int x) {
    int lo = 0, hi = a.size();                    // answer in [lo, hi]
    while (lo < hi) {
        int mid = lo + (hi - lo) / 2;
        if (a[mid] < x) lo = mid + 1;
        else hi = mid;
    }
    return lo;                                    // a.size() if all < x
}

int main() {
    vector<int> a = {1, 3, 3, 5, 8};
    for (int x : {3, 4, 9}) cout << x << " -> " << lowerBound(a, x) << "\n";
}
