#include <iostream>
#include <stack>
#include <vector>
using namespace std;

int main() {
    vector<int> a = {2, 1, 5, 3, 4};
    vector<int> nge(a.size(), -1);
    stack<int> st;                                 // indices, values decreasing
    for (int i = 0; i < (int)a.size(); i++) {
        while (!st.empty() && a[st.top()] < a[i]) { nge[st.top()] = a[i]; st.pop(); }
        st.push(i);
    }
    for (int x : nge) cout << x << " ";
    cout << "\n";
}
