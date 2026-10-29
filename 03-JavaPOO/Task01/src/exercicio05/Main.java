package exercicio05;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);

        Imovel[] portfolio = new Imovel[2];

        for (int i = 0; i < portfolio.length; i++) {
            System.out.println("\n--- Cadatro de Imóvel " + (i + 1) + " ---");
            System.out.print("Digite o tipo do imóvel: 1 para apartamento ou 2 para casa: ");
            int tipo = scanner.nextInt();
            scanner.nextLine();

            System.out.print("Endereço: ");
            String endereco = scanner.nextLine();

            System.out.print("Área Total: ");
            double areaTotal = scanner.nextDouble();

            System.out.print("Valor do Aluguel: R$ ");
            double valorBase = scanner.nextDouble();

            if (tipo == 1) {
                System.out.print("Número do Andar: ");
                int andar = scanner.nextInt();

                System.out.print("Valor do Condomínio: R$ ");
                double condominio = scanner.nextDouble();

                portfolio[i] = new Apartamento(endereco, areaTotal, valorBase, andar, condominio);

            } else {
                System.out.print("Tamanho do Quintal: ");
                double quintal = scanner.nextDouble();

                System.out.print("Tem Piscina?: ");
                boolean piscina = scanner.nextBoolean();

                portfolio[i] = new Casa(endereco, areaTotal, valorBase, quintal, piscina);
            }
        }

        for (int i = 0; i < portfolio.length; i++) {
            System.out.println("\nImóvel " + (i + 1) + ": " + portfolio[i].getEndereco());
            System.out.println("Área Total: " + portfolio[i].getAreaTotal() + " m²");
            System.out.println("Valor Base: R$ " + portfolio[i].getValorBaseAluguel());

            System.out.println("Valor Total da Locação: R$ " + portfolio[i].calcularValorTotalLocacao());
        }

        scanner.close();
    }
}