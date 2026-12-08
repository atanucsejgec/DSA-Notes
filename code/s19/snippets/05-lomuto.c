int partition(int A[], int l, int h) {   /* pivot = A[h] */
    int pivot = A[h], i = l - 1;
    for (int j = l; j < h; j++)
        if (A[j] < pivot) swap(&A[++i], &A[j]);
    swap(&A[i + 1], &A[h]);
    return i + 1;                          /* then recurse (l, p-1) and (p+1, h) */
}
