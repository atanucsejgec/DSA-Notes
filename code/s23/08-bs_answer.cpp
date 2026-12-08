#include <iostream>
#include <vector>
using namespace std;

// Koko: smallest speed k to eat all piles within h hours
bool canFinish(const vector<int> &piles, int k, int h) {
    long hours = 0;
    for (int p : piles) hours += (p + k - 1) / k;     // ceil(p / k)
    return hours <= h;
}

int main() {
    vector<int> piles = {3, 6, 7, 11};
    int h = 8, lo = 1, hi = 11;
    while (lo < hi) {
        int mid = lo + (hi - lo) / 2;
        if (canFinish(piles, mid, h)) hi = mid;       // mid works, try smaller
        else lo = mid + 1;
    }
    cout << "min speed = " << lo << "\n";
}
