namespace BreakoutGame.Models;

public class Ball {

    public double X { get; set; } = 400;
    public double Y { get; set; } = 250;
    public double Radius { get; set; } = 7;
    public double VelocityX { get; set; } = 200;
    public double VelocityY { get; set; } = -200;

    public void Move(double deltaTime) {
        X += VelocityX * deltaTime;
        Y += VelocityY * deltaTime;
    }

    public void Reset() {
        X = 400;
        Y = 250;
        VelocityX = 200;
        VelocityY = -200;
    }
}