#include <stdio.h>

int s[5] = {-1, -1, -1, -1, -1};

int Find(int u) {
    int x = u;
    while (s[x] > 0) x = s[x];
    while (u != x) { int nx = s[u]; s[u] = x; u = nx; }
    return x;
}

void Union(int a, int b) {                    // a, b roots
    if (s[a] <= s[b]) { s[a] += s[b]; s[b] = a; }
    else              { s[b] += s[a]; s[a] = b; }
}

int main(void) {
    int e[4][2] = {{1,2},{2,3},{3,4},{4,2}};
    for (int i = 0; i < 4; i++) {
        int a = Find(e[i][0]), b = Find(e[i][1]);
        if (a == b) { printf("cycle at edge %d-%d\n", e[i][0], e[i][1]); return 0; }
        Union(a, b);
    }
    printf("no cycle\n");
    return 0;
}
