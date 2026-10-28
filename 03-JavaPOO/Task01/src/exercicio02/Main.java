package exercicio02;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner entrada = new Scanner(System.in);

        Veiculo[] frota = new Veiculo[2];

        for (int i = 0; i < frota.length; i++) {
            System.out.println("\n--- Cadastrando Veículo " + (i + 1) + " ---");
            System.out.print("Digite o tipo (1 para Carro / 2 para Caminhão): ");
            int tipo = entrada.nextInt();
            entrada.nextLine();

            System.out.print("Marca: ");
            String marca = entrada.nextLine();

            System.out.print("Modelo: ");
            String modelo = entrada.nextLine();

            System.out.print("Ano de Fabricação: ");
            int ano = entrada.nextInt();

            System.out.print("Preço Base (R$): ");
            double preco = entrada.nextDouble();

            if (tipo == 1) {
                System.out.print("Quantidade de portas: ");
                int portas = entrada.nextInt();

                System.out.print("Tem ar-condicionado? (true/false): ");
                boolean ar = entrada.nextBoolean();

                frota[i] = new Carro(marca, modelo, ano, preco, portas, ar);

            } else {
                System.out.print("Capacidade de carga (toneladas): ");
                double carga = entrada.nextDouble();

                System.out.print("Quantidade de eixos: ");
                int eixos = entrada.nextInt();

                frota[i] = new Caminhao(marca, modelo, ano, preco, carga, eixos);
            }
        }

        System.out.println();
        System.out.println("*** RELATÓRIO ***");
        System.out.println();

        for (int i = 0; i < frota.length; i++) {
            Veiculo v = frota[i];
            System.out.println("\nVeículo: " + v.getMarca() + "-" + v.getModelo() + " (" + v.getAnoFabricacao() + ")");
            System.out.println("Preço Base: R$ " + v.getPrecoBase());
            System.out.println("Imposto Calculado: R$ " + v.calcularImposto());
            System.out.println("------------------------------------------");
        }

        entrada.close();
    }
}