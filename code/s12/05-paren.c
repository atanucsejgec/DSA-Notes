#include <stdio.h>
#include <stdlib.h>

struct Node {
    char data;
    struct Node *next;
} *top = NULL;

void push(char x) {
    struct Node *t = (struct Node *)malloc(sizeof(struct Node));
    t->data = x;
    t->next = top;
    top = t;
}

char pop(void) {
    char x = -1;
    if (top != NULL) {
        struct Node *t = top;
        top = top->next;
        x = t->data;
        free(t);
    }
    return x;
}

int isBalanced(const char *exp) {
    while (top) pop();                 // start with an empty stack
    for (int i = 0; exp[i] != '\0'; i++) {
        if (exp[i] == '(')
            push(exp[i]);
        else if (exp[i] == ')') {
            if (top == NULL) return 0; // nothing to match
            pop();
        }
    }
    return top == NULL;                // empty at the end?
}

int main(void) {
    const char *tests[] = {"((a+b)*(c-d))", "((a+b)*(c-d)", "(a+b))", "a+b"};
    for (int i = 0; i < 4; i++)
        printf("%-15s %s\n", tests[i], isBalanced(tests[i]) ? "balanced" : "NOT balanced");
    return 0;
}
