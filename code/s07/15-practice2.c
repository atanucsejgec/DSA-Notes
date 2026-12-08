#include <stdio.h>

int firstUnique(const char *s) {
    int H[26] = {0};
    for (int i = 0; s[i]; i++) H[s[i] - 'a']++;
    for (int i = 0; s[i]; i++) if (H[s[i] - 'a'] == 1) return i;
    return -1;
}

int main(void) {
    printf("%d %d %d\n", firstUnique("leetcode"), firstUnique("loveleetcode"), firstUnique("aabb"));
    return 0;
}
