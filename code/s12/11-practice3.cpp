#include <iostream>
#include <stack>
#include <vector>
using namespace std;

int main() {
    vector<int> a = {4, 5, 2, 25, 7};
    vector<int> ans(a.size(), -1);
    stack<int> st;                       // indexes still waiting for a bigger value
    for (int i = 0; i < (int)a.size(); i++) {
        while (!st.empty() && a[st.top()] < a[i]) {
            ans[st.top()] = a[i];
            st.pop();
        }
        st.push(i);
    }
    for (size_t i = 0; i < a.size(); i++) cout << a[i] << " -> " << ans[i] << endl;
    return 0;
}
