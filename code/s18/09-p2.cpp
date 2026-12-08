#include <iostream>
#include <queue>
#include <vector>
#include <functional>
using namespace std;

// k-th largest: keep a MIN heap of the k largest seen so far.
int kthLargest(const vector<int>& v, int k) {
    priority_queue<int, vector<int>, greater<int>> h;
    for (int x : v) {
        h.push(x);
        if ((int)h.size() > k) h.pop();   // throw away the smallest
    }
    return h.top();                       // smallest of the k largest
}

int main() {
    vector<int> v = {3, 2, 1, 5, 6, 4};
    cout << kthLargest(v, 2) << endl;     // 5
    cout << kthLargest({3, 2, 3, 1, 2, 4, 5, 5, 6}, 4) << endl;  // 4
    return 0;
}
