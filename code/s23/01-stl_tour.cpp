#include <iostream>
#include <vector>
#include <list>
#include <stack>
#include <queue>
#include <deque>
#include <set>
#include <map>
#include <unordered_map>
#include <algorithm>
#include <functional>
using namespace std;

int main() {
    vector<int> v = {5, 2, 8, 1};
    v.push_back(7);
    sort(v.begin(), v.end());                         // 1 2 5 7 8
    cout << "vector: " << v[0] << ".." << v.back()
         << ", lower_bound(6) -> " << *lower_bound(v.begin(), v.end(), 6) << "\n";

    list<int> L = {1, 2, 3};
    L.push_front(0); L.pop_back();
    cout << "list:"; for (int x : L) cout << " " << x; cout << "\n";

    stack<int> st; st.push(1); st.push(2);
    cout << "stack top: " << st.top() << "\n";

    queue<int> q; q.push(1); q.push(2);
    cout << "queue front: " << q.front() << "\n";

    deque<int> dq; dq.push_back(2); dq.push_front(1);
    cout << "deque: " << dq.front() << " " << dq.back() << "\n";

    priority_queue<int> maxh;                         // max-heap
    priority_queue<int, vector<int>, greater<int>> minh;  // min-heap
    for (int x : {4, 9, 1}) { maxh.push(x); minh.push(x); }
    cout << "max-heap top: " << maxh.top() << ", min-heap top: " << minh.top() << "\n";

    set<int> s = {3, 1, 2, 3};                        // sorted, unique
    cout << "set:"; for (int x : s) cout << " " << x; cout << "\n";

    map<string, int> m; m["b"] = 2; m["a"] = 1;      // sorted by key
    for (auto &[k, val] : m) cout << k << "=" << val << " ";
    cout << "\n";

    unordered_map<int, int> freq;
    for (int x : {1, 1, 2}) freq[x]++;
    cout << "freq[1] = " << freq[1] << ", has 5? " << freq.count(5) << "\n";
    return 0;
}
