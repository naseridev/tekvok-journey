int red = 11;
int green = 12;
int blue = 13;

int button = 7;
int check = 0;

int state[3][3] = {
  { 1, 0, 0 },
  { 0, 1, 0 },
  { 0, 0, 1 }
};

void setup() {
  // put your setup code here, to run once:

  // OUTPUTS
  pinMode(red, OUTPUT);
  pinMode(green, OUTPUT);
  pinMode(blue, OUTPUT);

  // INPUTS
  pinMode(button, INPUT);
}

void loop() {
  // put your main code here, to run repeatedly:

  if (digitalRead(button) == LOW) {
    check = !check;
  }

  if (check) {
    for (int i = 0; i < 3; i++) {
      digitalWrite(red, state[i][0]);
      digitalWrite(green, state[i][1]);
      digitalWrite(blue, state[i][2]);
      delay(200);
    }
  } else {
    digitalWrite(red, 0);
    digitalWrite(green, 0);
    digitalWrite(blue, 0);
    delay(200);
  }
}
