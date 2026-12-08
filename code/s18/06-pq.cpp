#include <iostream>
#include <queue>
#include <vector>
#include <functional>
using namespace std;

int main() {
    // Max priority queue (larger number = higher priority) - a max heap
    priority_queue<int> maxq;
    // Min priority queue (smaller number = higher priority) - a min heap
    priority_queue<int, vector<int>, greater<int>> minq;

    for (int x : {4, 9, 5, 10, 6, 20, 8}) {   // the video's elements
        maxq.push(x);      // O(log n)
        minq.push(x);
    }
    cout << "max-first: ";
    while (!maxq.empty()) { cout << maxq.top() << " "; maxq.pop(); }
    cout << "\nmin-first: ";
    while (!minq.empty()) { cout << minq.top() << " "; minq.pop(); }
    cout << endl;

    // Jobs: (priority, name). Smaller priority number is served first.
    using Job = pair<int, string>;
    priority_queue<Job, vector<Job>, greater<Job>> jobs;
    jobs.push({3, "print"});
    jobs.push({1, "keyboard"});
    jobs.push({2, "disk"});
    while (!jobs.empty()) {
        cout << jobs.top().first << " " << jobs.top().second << endl;
        jobs.pop();
    }
    return 0;
}
