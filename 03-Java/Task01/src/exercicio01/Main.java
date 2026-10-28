package exercicio01;

public class Main {
    public static void main(String[] args) {

        Produto jogoFisico = new ProdutoFisico("The Legend of Zelda", 360.00, 0.350, 40.00);
        Produto jogoDigital = new ProdutoDigital("Super Mario Bros (Digital)", 250.00, 15000.0, 0.001);
        Produto jogoPromocional = new ProdutoPromocional("Mario Kart 8 (Promoção)", 250.00, 30.0);

        System.out.println("=== NERD STORE ===");
        System.out.println();
        System.out.println("1. Mídia Física:");
        System.out.println("   Jogo: " + jogoFisico.getNome());
        System.out.println("   Preço: R$ " + jogoFisico.getPrecoBase());
        System.out.println("   Preço Final (com frete): R$ " + jogoFisico.calcularPrecoFinal());

        System.out.println();
        System.out.println("1. Mídia Digital:");
        System.out.println("   Jogo: " + jogoDigital.getNome());
        System.out.println("   Preço: R$ " + jogoDigital.getPrecoBase());
        System.out.println("   Preço Final: R$ " + jogoDigital.calcularPrecoFinal());

        System.out.println();
        System.out.println("1. Mídia Promocional:");
        System.out.println("   Jogo: " + jogoPromocional.getNome());
        System.out.println("   Preço: R$ " + jogoPromocional.getPrecoBase());
        System.out.println("   Preço Final (com 30% OFF): R$ " + jogoPromocional.calcularPrecoFinal());
    }
}
