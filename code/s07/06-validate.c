#include <stdio.h>

int valid(const char *name) {
    for (int i = 0; name[i] != '\0'; i++) {
        char c = name[i];
        if (!(c >= 'A' && c <= 'Z') && !(c >= 'a' && c <= 'z') && !(c >= '0' && c <= '9'))
            return 0;
    }
    return 1;
}

int main(void) {
    const char *tests[] = {"Ani321", "Ani?321", "dsa_2026"};
    for (int k = 0; k < 3; k++)
        printf("%-9s -> %s\n", tests[k], valid(tests[k]) ? "valid" : "invalid");
    return 0;
}
