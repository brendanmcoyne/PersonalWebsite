namespace BreakoutGame.Models;

public enum GameStatus {
    Ready,
    Playing,
    Paused,
    GameOver,
    Won
}

public class GameState {
    public int Score { get; set; } = 0;
    public int HighScore { get; set; } = 0;
    public int Lives { get; set; } = 3;
    public int Level { get; set; } = 1;
    public GameStatus Status { get; set; } = GameStatus.Ready;

    public void AddScore(int points) {
        Score += points;
        if (Score > HighScore) {
            HighScore = Score;
        }
    }

    public void LoseLife() {
        if (Lives > 0) {
                Lives--;
        }
        if (Lives == 0) {
            Status = GameStatus.GameOver;
        }
    }

    public void Reset() {
        Score = 0;
        Lives = 3;
        Level = 1;
        Status = GameStatus.Ready;
    }
}