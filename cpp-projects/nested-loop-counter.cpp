#include <iostream>

using namespace std;

void main()
{
    int i, j, sum = 5;

    for (i = 0; i <= 6; i++)
        for (j = 2; j > 0; j--)
        {
            sum++;
        }

    cout << sum;
}