void create() {
    struct Node *t, *last = NULL;
    int num;
    printf("Enter number of terms: ");
    scanf("%d", &num);
    printf("Enter each term with coeff and exp\n");
    for (int i = 0; i < num; i++) {
        t = (struct Node *)malloc(sizeof(struct Node));
        scanf("%d%d", &t->coeff, &t->exp);
        t->next = NULL;
        if (poly == NULL) poly = last = t;
        else { last->next = t; last = t; }
    }
}
