#include <stdio.h>
#include <ctype.h>
#include <string.h>

int isPal(const char *s) {
    int i = 0, j = (int)strlen(s) - 1;
    while (i < j) {
        if (!isalnum((unsigned char)s[i])) { i++; continue; }
        if (!isalnum((unsigned char)s[j])) { j--; continue; }
        if (tolower((unsigned char)s[i]) != tolower((unsigned char)s[j])) return 0;
        i++; j--;
    }
    return 1;
}

int main(void) {
    printf("%d\n", isPal("A man, a plan, a canal: Panama"));
    printf("%d\n", isPal("race a car"));
    return 0;
}
