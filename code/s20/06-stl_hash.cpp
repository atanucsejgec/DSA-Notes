#include <iostream>
#include <unordered_map>
#include <unordered_set>
#include <vector>
using namespace std;

int main() {
    vector<int> a = {4, 1, 4, 2, 1, 4};
    unordered_map<int, int> freq;            // key -> count
    for (int x : a) freq[x]++;
    cout << "count of 4 = " << freq[4] << "\n";

    unordered_set<int> seen;
    for (int x : a) {
        if (seen.count(x)) { cout << "first repeat = " << x << "\n"; break; }
        seen.insert(x);
    }
    cout << "has 7? " << (seen.find(7) != seen.end() ? "yes" : "no") << "\n";
    cout << "max load factor = " << freq.max_load_factor() << "\n";
    return 0;
}
