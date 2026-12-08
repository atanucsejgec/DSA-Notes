#include <iostream>
#include <vector>
using namespace std;

// 0-based max heap: children of i are 2i+1 and 2i+2, parent is (i-1)/2
class MaxHeap {
    vector<int> a;

    void upHeap(int i) {
        int x = a[i];
        while (i > 0 && x > a[(i - 1) / 2]) {
            a[i] = a[(i - 1) / 2];
            i = (i - 1) / 2;
        }
        a[i] = x;
    }
    void downHeap(int i) {
        int n = a.size();
        while (true) {
            int big = i, l = 2 * i + 1, r = 2 * i + 2;
            if (l < n && a[l] > a[big]) big = l;
            if (r < n && a[r] > a[big]) big = r;
            if (big == i) return;
            swap(a[i], a[big]);
            i = big;
        }
    }

public:
    MaxHeap() {}
    MaxHeap(const vector<int>& v) : a(v) {          // heapify: O(n)
        for (int i = (int)a.size() / 2 - 1; i >= 0; i--)
            downHeap(i);
    }
    void insert(int x) { a.push_back(x); upHeap(a.size() - 1); }  // O(log n)
    int top() const { return a[0]; }                               // O(1)
    int deleteMax() {                                              // O(log n)
        int x = a[0];
        a[0] = a.back();
        a.pop_back();
        if (!a.empty()) downHeap(0);
        return x;
    }
    bool empty() const { return a.empty(); }
    int size() const { return a.size(); }
    void print() const {
        for (int x : a) cout << x << " ";
        cout << endl;
    }
};

int main() {
    MaxHeap h;
    for (int x : {10, 20, 15, 30, 40}) h.insert(x);
    cout << "by insert : "; h.print();

    MaxHeap g({10, 20, 15, 12, 40, 25, 18});
    cout << "by heapify: "; g.print();

    cout << "deleteMax : " << g.deleteMax() << " -> "; g.print();
    g.insert(50);
    cout << "insert 50 : "; g.print();

    cout << "all out   : ";
    while (!g.empty()) cout << g.deleteMax() << " ";
    cout << endl;
    return 0;
}
