#include <iostream>

using namespace std;

void bubbleSort(int arr[], int n)
{
    int i = 0, j = 0, temp = 0;

    for (i = 0; i < n - 1; i++) {
        bool swapped = false;

        for (j = 0; j < n - i - 1; j++) {

            if (arr[j] > arr[j + 1]) {

                temp = arr[j];
                arr[j] = arr[j + 1];
                arr[j + 1] = temp;
                swapped = true;
            }
        }

        if (!swapped)
            break;
    }
}

void main()
{
    int i = 0;
    int arr[] = {64, 34, 25, 12, 22, 11, 90};
    int size = sizeof(arr) / sizeof(arr[0]);

    bubbleSort(arr, size);

    cout << "Sorted array: ";

    for (i = 0; i < size; i++) {
        cout << arr[i] << " ";
    }

    cout << endl;
}