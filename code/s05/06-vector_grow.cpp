#include <iostream>
#include <vector>
using namespace std;

int main() {
    vector<int> v;
    size_t lastCap = 0;
    for (int i = 0; i < 20; i++) {
        v.push_back(i);
        if (v.capacity() != lastCap) {
            lastCap = v.capacity();
            cout << "size " << v.size() << " -> capacity " << lastCap << "\n";
        }
    }
    return 0;
}
