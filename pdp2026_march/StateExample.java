// 1. State interface
interface State {
    void play(MediaPlayer player);
    void pause(MediaPlayer player);
    void stop(MediaPlayer player);
}

// 2. Concrete states
class PlayingState implements State {
    public void play(MediaPlayer player) {
        System.out.println("Already playing.");
    }

    public void pause(MediaPlayer player) {
        System.out.println("Pausing playback.");
        player.setState(new PausedState());
    }

    public void stop(MediaPlayer player) {
        System.out.println("Stopping player.");
        player.setState(new StoppedState());
    }
}

class PausedState implements State {
    public void play(MediaPlayer player) {
        System.out.println("Resuming playback.");
        player.setState(new PlayingState());
    }

    public void pause(MediaPlayer player) {
        System.out.println("Already paused.");
    }

    public void stop(MediaPlayer player) {
        System.out.println("Stopping player from pause.");
        player.setState(new StoppedState());
    }
}

class StoppedState implements State {
    public void play(MediaPlayer player) {
        System.out.println("Starting playback from beginning.");
        player.setState(new PlayingState());
    }

    public void pause(MediaPlayer player) {
        System.out.println("Cannot pause. Player is stopped.");
    }

    public void stop(MediaPlayer player) {
        System.out.println("Already stopped.");
    }
}

// 3. Context (MediaPlayer)
class MediaPlayer {
    private State state;

    public MediaPlayer() {
        state = new StoppedState(); // initial state
    }

    public void setState(State state) {
        this.state = state;
    }

    public void play() {
        state.play(this);
    }

    public void pause() {
        state.pause(this);
    }

    public void stop() {
        state.stop(this);
    }
}

// 4. Usage
public class StateExample {
    public static void main(String[] args) {
        MediaPlayer player = new MediaPlayer();

        player.play();   
        player.pause();  
        player.play();  
        player.stop();  
    }
}