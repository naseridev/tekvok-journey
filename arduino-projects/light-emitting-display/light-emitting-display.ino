int rows[7] = { 2, 3, 4, 5, 6, 7, 8 };
int columns[5] = { 9, 10, 11, 12, 13 };

int N[7][5] = {
  { 1, 0, 0, 0, 1 },
  { 1, 0, 0, 0, 1 },
  { 1, 1, 0, 0, 1 },
  { 1, 0, 1, 0, 1 },
  { 1, 0, 0, 1, 1 },
  { 1, 0, 0, 0, 1 },
  { 1, 0, 0, 0, 1 }
};

void setup() {
  for (int i = 0; i < 7; i++) {
    pinMode(rows[i], OUTPUT);
    digitalWrite(rows[i], HIGH);
  }

  for (int i = 0; i < 5; i++) {
    pinMode(columns[i], OUTPUT);
    digitalWrite(columns[i], LOW);
  }
}

void loop() {
  for (int col = 0; col < 5; col++) {
    digitalWrite(columns[col], HIGH);

    for (int row = 0; row < 7; row++) {
      digitalWrite(rows[row], !N[row][col]);
    }

    delay(2);
    digitalWrite(columns[col], LOW);
  }
}