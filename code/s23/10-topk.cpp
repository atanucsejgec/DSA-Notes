#include <iostream>
#include <queue>
#include <vector>
#include <functional>
using namespace std;

int main() {
    vector<int> a = {3, 2, 1, 5, 6, 4};
    int k = 2;
    priority_queue<int, vector<int>, greater<int>> h;   // min-heap
    for (int x : a) {
        h.push(x);
        if ((int)h.size() > k) h.pop();                    // drop smallest
    }
    cout << k << "th largest = " << h.top() << "\n";
}
