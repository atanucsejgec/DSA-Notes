#include <iostream>
#include <string>
#include <algorithm>
using namespace std;

int main() {
    string s = "the sky is blue";
    reverse(s.begin(), s.end());                 // "eulb si yks eht"
    size_t start = 0;
    for (size_t i = 0; i <= s.size(); i++)
        if (i == s.size() || s[i] == ' ') {
            reverse(s.begin() + start, s.begin() + i);
            start = i + 1;
        }
    cout << s << endl;
}
