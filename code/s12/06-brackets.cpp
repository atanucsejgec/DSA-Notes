#include <iostream>
#include <stack>
#include <map>
#include <string>
using namespace std;

bool isBalanced(const string &exp) {
    map<char, char> partner = {{')', '('}, {']', '['}, {'}', '{'}};
    stack<char> stk;
    for (char c : exp) {
        if (c == '(' || c == '[' || c == '{')
            stk.push(c);
        else if (c == ')' || c == ']' || c == '}') {
            if (stk.empty() || stk.top() != partner[c])
                return false;
            stk.pop();
        }
    }
    return stk.empty();
}

int main() {
    for (string s : {"{([a+b]*[c-d])/e}", "{([a+b]*[c-d)]/e}", "{[}]", "[(a)"})
        cout << s << " -> " << (isBalanced(s) ? "balanced" : "NOT balanced") << endl;
    return 0;
}
