int out[10][4] = {
  { 0, 0, 0, 0 },
  { 0, 0, 0, 1 },
  { 0, 0, 1, 0 },
  { 0, 0, 1, 1 },
  { 0, 1, 0, 0 },
  { 0, 1, 0, 1 },
  { 0, 1, 1, 0 },
  { 0, 1, 1, 1 },
  { 1, 0, 0, 0 },
  { 1, 0, 0, 1 }
};

int m = 4, h = 0;

void setup() {
  for (int p = 0; p < 12; p++) {
    pinMode(p, OUTPUT);
  }
}

void loop() {
  for (int i = 0; i < 10; i++) {
    for (int j = 0; j < 4; j++) {
      digitalWrite(j, out[i][j]);
    }
    delay(500);
  }

  m++;

  if (m > 5) {
    m = 0;
    h++;
  }

  for (int j = 0; j < 4; j++) {
    digitalWrite(4 + j, out[m][j]);
  }

  for (int j = 0; j < 4; j++) {
    digitalWrite(8 + j, out[h][j]);
  }
}


