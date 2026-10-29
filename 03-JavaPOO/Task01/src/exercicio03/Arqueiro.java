package exercicio03;
import java.util.Random;

public class Arqueiro extends Personagem {

    public Arqueiro(String nome, int vida, int nivel) {
        super(nome, vida, nivel);
    }

    @Override
    public void atacar(Personagem alvo) {
        int dano = 10;
        Random random = new Random();

        if (random.nextDouble() < 0.4) {
            dano *= 2;
        }

        alvo.receberDano(dano);
    }
}