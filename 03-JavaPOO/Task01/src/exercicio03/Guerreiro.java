package exercicio03;

public class Guerreiro extends Personagem {

    public Guerreiro(String nome, int vida, int nivel) {
        super(nome, vida, nivel);
    }

    @Override
    public void receberDano(int dano) {
        int danoReduzido = dano - 5;
        if (danoReduzido < 0) {
            danoReduzido = 0;
        }
        super.receberDano(danoReduzido);
    }
}
