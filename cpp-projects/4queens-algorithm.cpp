#include <iostream>

using namespace std;

bool isSafe(int board[4][4], int row, int col)
{
    int i = 0;

	for (i = 0; i < col; i++)
		if (board[row][i])
			return false;

	for (i = row, j = col; i >= 0 && j >= 0; i--, j--)
		if (board[i][j])
			return false;

	for (i = row, j = col; j >= 0 && i < 4; i++, j--)
		if (board[i][j])
			return false;

	return true;
}

bool solveQueens(int board[4][4], int col)
{
	if (col >= 4)
		return true;

	for (int i = 0; i < 4; i++) {
		if (isSafe(board, i, col)) {
			board[i][col] = 1;

			if (solveQueens(board, col + 1))
				return true;

			board[i][col] = 0;
		}
	}

	return false;
}

void viewBoard(int board[4][4])
{
	for (int i = 0; i < 4; i++) {
		for (int j = 0; j < 4; j++)
			cout << (board[i][j] ? "Q " : ". ");
		cout << endl;
	}
}

void main()
{
	int board[4][4] = {0};

	if (solveQueens(board, 0))
		viewBoard(board);
	else
		cout << "No solution" << endl;
}