#include <iostream>

using namespace std;

bool isPrime(int n)
{
	if (n <= 1 || n % 2 == 0 || n % 3 == 0)
		return false;

	if (n <= 3)
		return true;

	for (int i = 5; i * i < n + 1; i += 6)
    {
		if (n % i == 0 || n % (i + 2) == 0)
			return false;
	}

	return true;
}

int main()
{
	for (int i = 1; i < 1001; i++)
    {
		if (isPrime(i))
			cout << i << " ";
	}

	cout << endl;

	return 0;
}