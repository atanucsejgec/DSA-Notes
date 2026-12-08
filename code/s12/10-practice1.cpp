#include <iostream>
#include <stack>
#include <string>
using namespace std;

int main() {
    string s = "STACK", r;
    stack<char> st;
    for (char c : s) st.push(c);
    while (!st.empty()) { r += st.top(); st.pop(); }
    cout << r << endl;
    return 0;
}
