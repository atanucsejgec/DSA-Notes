#include <stdio.h>

int main(void) {
    char *S = "welcome";
    int i;
    for (i = 0; S[i] != '\0'; i++) { }
    printf("Length is %d\n", i);
    return 0;
}
