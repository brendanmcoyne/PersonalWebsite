namespace BreakoutGame.Models;

public class Brick {

    public double X { get; set; }
    public double Y { get; set; }
    public double Width { get; set; } = 70;
    public double Height { get; set; } = 25;
    public bool Destroyed { get; set; } = false;
    public string Color { get; set; }
    public int Points { get; } = 10;

    public Brick(double x, double y, string color) {
        X = x;
        Y = y;
        Color = color;
    }

    public void Destroy() {
        Destroyed = true;
    }

    public void Reset() {
        Destroyed = false;
    }
}