for (i = 0; i < m; i++) {
    p = A[i];
    for (j = 0; j < n; j++) {
        if (j == p->col) { printf("%d ", p->val); p = p->next; }
        else printf("0 ");
    }
    printf("\n");
}
