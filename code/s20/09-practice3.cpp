#include <iostream>
#include <unordered_map>
#include <vector>
using namespace std;

int main() {
    vector<int> a = {2, 7, 11, 15};
    int target = 9;
    unordered_map<int, int> pos;              // value -> index
    for (int i = 0; i < (int)a.size(); i++) {
        auto it = pos.find(target - a[i]);
        if (it != pos.end()) { cout << it->second << " " << i << "\n"; break; }
        pos[a[i]] = i;
    }
    return 0;
}
