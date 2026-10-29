package exercicio03;

public class Main {
    public static void main(String[] args) {

        Guerreiro guerreiro = new Guerreiro("Manoelão", 100, 1);
        Mago mago = new Mago("Janaina", 100, 1, 30);
        Arqueiro arqueiro = new Arqueiro("Martina", 100, 1);

        mago.atacarEspecial(guerreiro);
        arqueiro.atacar(mago);
        guerreiro.atacar(arqueiro);

        System.out.println("Vida do guerreiro: " + guerreiro.getVida());
        System.out.println("Vida do mago: " + mago.getVida());
        System.out.println("Vida do arqueiro: " + arqueiro.getVida());
    }
}