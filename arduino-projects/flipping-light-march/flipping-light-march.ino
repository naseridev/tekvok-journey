void setup() {
  for (int i = 0; i < 4; i++) {
    pinMode(i, OUTPUT);
  }
}

bool mode = true;

void loop() {
  if (mode) {
    for (int i = 0; i < 4; i++) {
      digitalWrite(i, HIGH);
      delay(1000);
    }
  } else {
    for (int i = 0; i < 4; i++) {
      digitalWrite(i, LOW);
      delay(1000);
    }
  }

  mode = !mode;
}
