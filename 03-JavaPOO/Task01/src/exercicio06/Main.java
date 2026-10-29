package exercicio06;
import java.util.ArrayList;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);
        ArrayList<Ingresso> listaIngressos = new ArrayList<>();

        int opcao;

        do {
            System.out.println("\nEscolha o tipo de ingresso:");
            System.out.println("1 - Ingresso Normal");
            System.out.println("2 - VIP");
            System.out.println("3 - Meia-Entrada");
            System.out.println("0 - Finalizar");
            System.out.print("Opção: ");
            opcao = scanner.nextInt();
            scanner.nextLine();

            if (opcao == 0) {
                break;
            }

            System.out.print("Nome do Evento:");
            String nomeEvento = scanner.nextLine();

            System.out.print("Preço: R$");
            double precoBase = scanner.nextDouble();

            if (opcao == 1) {
                Ingresso ingresso = new Ingresso(nomeEvento, precoBase);
                listaIngressos.add(ingresso);
            } else if (opcao == 2) {
                System.out.print("Valor do Camarote: R$");
                double valorCamarote = scanner.nextDouble();

                System.out.print("Tem Open Bar?:");
                boolean temOpenBar = scanner.nextBoolean();

                IngressoVIP ingressoVIP = new IngressoVIP(nomeEvento, precoBase, valorCamarote, temOpenBar);
                listaIngressos.add(ingressoVIP);

            } else if (opcao == 3) {
                scanner.nextLine();
                System.out.print("Carteira de Estudante:");
                String documento = scanner.nextLine();

                IngressoMeia ingressoMeia = new IngressoMeia(nomeEvento, precoBase, documento, 0.5);
                listaIngressos.add(ingressoMeia);
            }

        } while (true);

        if (listaIngressos.isEmpty()) {
            System.out.println("Nenhum ingresso cadastrado.");
        } else {
            for (Ingresso ing : listaIngressos) {
                System.out.println("Evento: " + ing.getNomeEvento());
                System.out.println("Preço Base: R$ " + ing.getPrecoBase());
                System.out.println("Preço Final: R$ " + ing.calcularPrecoFinal());
            }
        }
        scanner.close();
    }
}
