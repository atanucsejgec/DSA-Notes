#include <iostream>
#include <string>
#include <vector>
using namespace std;

// longest substring without repeating characters
int main() {
    string s = "abcabcbb";
    vector<int> last(256, -1);
    int best = 0, left = 0;
    for (int right = 0; right < (int)s.size(); right++) {
        unsigned char c = s[right];
        if (last[c] >= left) left = last[c] + 1;   // shrink past the repeat
        last[c] = right;
        best = max(best, right - left + 1);
    }
    cout << best << "\n";
}
