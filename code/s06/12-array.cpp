#include <iostream>
using namespace std;

template <class T>
class Array {
private:
    T *A;
    int size;
    int length;
    void swap(T *x, T *y) { T t = *x; *x = *y; *y = t; }
public:
    Array() { size = 10; A = new T[10]; length = 0; }
    Array(int sz) { size = sz; length = 0; A = new T[size]; }
    ~Array() { delete[] A; }

    void Display();
    void Append(T x);
    void Insert(int index, T x);
    T Delete(int index);
    int LinearSearch(T key);
    int BinarySearch(T key);
    T Max();
    void Reverse();
    Array<T> *Merge(Array<T> &b);
};

template <class T> void Array<T>::Display() {
    for (int i = 0; i < length; i++) cout << A[i] << " ";
    cout << endl;
}
template <class T> void Array<T>::Append(T x) {
    if (length < size) A[length++] = x;
}
template <class T> void Array<T>::Insert(int index, T x) {
    if (index >= 0 && index <= length && length < size) {
        for (int i = length - 1; i >= index; i--) A[i + 1] = A[i];
        A[index] = x;
        length++;
    }
}
template <class T> T Array<T>::Delete(int index) {
    T x = 0;
    if (index >= 0 && index < length) {
        x = A[index];
        for (int i = index; i < length - 1; i++) A[i] = A[i + 1];
        length--;
    }
    return x;
}
template <class T> int Array<T>::LinearSearch(T key) {
    for (int i = 0; i < length; i++) if (A[i] == key) return i;
    return -1;
}
template <class T> int Array<T>::BinarySearch(T key) {
    int l = 0, h = length - 1;
    while (l <= h) {
        int mid = (l + h) / 2;
        if (key == A[mid]) return mid;
        else if (key < A[mid]) h = mid - 1;
        else l = mid + 1;
    }
    return -1;
}
template <class T> T Array<T>::Max() {
    T m = A[0];
    for (int i = 1; i < length; i++) if (A[i] > m) m = A[i];
    return m;
}
template <class T> void Array<T>::Reverse() {
    for (int i = 0, j = length - 1; i < j; i++, j--) swap(&A[i], &A[j]);
}
template <class T> Array<T> *Array<T>::Merge(Array<T> &b) {
    Array<T> *c = new Array<T>(length + b.length);
    int i = 0, j = 0;
    while (i < length && j < b.length)
        c->A[c->length++] = (A[i] < b.A[j]) ? A[i++] : b.A[j++];
    while (i < length)   c->A[c->length++] = A[i++];
    while (j < b.length) c->A[c->length++] = b.A[j++];
    return c;
}

int main() {
    Array<int> arr(10);
    for (int x : {5, 9, 14, 20}) arr.Append(x);
    arr.Insert(2, 12);
    arr.Display();
    cout << "Deleted " << arr.Delete(0) << endl;
    arr.Display();
    cout << "BinarySearch(14) = " << arr.BinarySearch(14) << endl;
    cout << "Max = " << arr.Max() << endl;

    Array<int> other(5);
    for (int x : {1, 10, 13}) other.Append(x);
    Array<int> *m = arr.Merge(other);
    cout << "Merged: "; m->Display();
    delete m;

    Array<float> f(5);           // same class, different type
    f.Append(2.5f); f.Append(1.25f); f.Reverse();
    f.Display();
    return 0;
}
