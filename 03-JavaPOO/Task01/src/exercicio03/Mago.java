package exercicio03;

public class Mago extends Personagem {
    private int mana;

    public Mago(String nome, int vida, int nivel, int mana) {
        super(nome, vida, nivel);
        this.mana = mana;
    }

    public int getMana() {
        return mana;
    }

    public void atacarEspecial(Personagem alvo) {
        if (mana >= 10) {
            mana -= 10;
            alvo.receberDano(20);
        }
    }
}
