namespace BreakoutGame.Models;

public class Paddle {

    public double X { get; set; } = 340;
    public double Y { get; set; } = 465;
    public double Width { get; set; } = 120;
    public double Height { get; set; } = 15;
    public double Speed { get; set; } = 450;

    public void MoveLeft(double deltaTime) {
        X -= Speed * deltaTime;
    }

    public void MoveRight(double deltaTime) {
        X += Speed * deltaTime;
    }

    public void KeepPosition(double gameWidth) {
        if (X < 0) {
            X = 0;
        }
        if (X + Width > gameWidth) {
            X = gameWidth - Width;
        }
    }

    public void Reset() {
        X = 340;
        Y = 465;
    }
}