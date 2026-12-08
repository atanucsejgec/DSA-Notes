#include <iostream>
#include <stack>
#include <string>
using namespace std;

int outPre(char x) {
    switch (x) {
        case '+': case '-': return 1;
        case '*': case '/': return 3;
        case '^': return 6;
        case '(': return 7;
        case ')': return 0;
    }
    return -1;
}

int inPre(char x) {
    switch (x) {
        case '+': case '-': return 2;
        case '*': case '/': return 4;
        case '^': return 5;
        case '(': return 0;
    }
    return -1;
}

bool isOperand(char x) { return outPre(x) == -1; }

string convert(const string &infix) {
    stack<char> stk;
    string postfix;
    size_t i = 0;
    while (i < infix.size()) {
        char c = infix[i];
        if (isOperand(c)) { postfix += c; i++; }
        else if (stk.empty() || outPre(c) > inPre(stk.top())) { stk.push(c); i++; }
        else if (outPre(c) == inPre(stk.top())) { stk.pop(); i++; }   // ')' meets '('
        else { postfix += stk.top(); stk.pop(); }
    }
    while (!stk.empty()) { postfix += stk.top(); stk.pop(); }
    return postfix;
}

int main() {
    for (string s : {"((a+b)*c)-d^e^f", "a+b*(c^d-e)^(f+g*h)-i", "a^b^c"})
        cout << s << "  ->  " << convert(s) << endl;
    return 0;
}
