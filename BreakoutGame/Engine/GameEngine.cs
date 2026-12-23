namespace BreakoutGame.Engine;
using BreakoutGame.Models;

public class GameEngine {
    public double GameWidth { get; } = 800;
    public double GameHeight { get; } = 500;
    public Ball Ball { get; } = new Ball;
    public Paddle Paddle { get; } = new Paddle;
    public Brick Bricks { get; } = new List<string>();
    public GameState State { get; } = new GameState;
}