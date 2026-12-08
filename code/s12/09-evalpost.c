#include <stdio.h>
#include <stdlib.h>

struct Node {
    int data;
    struct Node *next;
} *top = NULL;

void push(int x) {
    struct Node *t = (struct Node *)malloc(sizeof(struct Node));
    t->data = x;
    t->next = top;
    top = t;
}

int pop(void) {
    int x = -1;
    if (top) {
        struct Node *t = top;
        top = top->next;
        x = t->data;
        free(t);
    }
    return x;
}

int isOperand(char x) {
    return !(x == '+' || x == '-' || x == '*' || x == '/');
}

int eval(const char *postfix) {
    for (int i = 0; postfix[i] != '\0'; i++) {
        if (isOperand(postfix[i]))
            push(postfix[i] - '0');          // char digit → int
        else {
            int x2 = pop(), x1 = pop(), r = 0;
            switch (postfix[i]) {
                case '+': r = x1 + x2; break;
                case '-': r = x1 - x2; break;
                case '*': r = x1 * x2; break;
                case '/': r = x1 / x2; break;
            }
            push(r);
        }
    }
    return pop();
}

int main(void) {
    printf("35*62/+4- = %d\n", eval("35*62/+4-"));
    printf("234*+82/- = %d\n", eval("234*+82/-"));
    return 0;
}
