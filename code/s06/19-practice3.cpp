#include <iostream>
using namespace std;

int firstOcc(const int A[], int n, int key) {
    int l = 0, h = n - 1, ans = -1;
    while (l <= h) {
        int mid = l + (h - l) / 2;
        if (A[mid] == key) { ans = mid; h = mid - 1; }   // keep going left
        else if (A[mid] < key) l = mid + 1;
        else h = mid - 1;
    }
    return ans;
}

int main() {
    int A[] = {2, 4, 4, 4, 7, 9, 9, 12};
    cout << firstOcc(A, 8, 4) << " " << firstOcc(A, 8, 9) << " " << firstOcc(A, 8, 5) << endl;
}
