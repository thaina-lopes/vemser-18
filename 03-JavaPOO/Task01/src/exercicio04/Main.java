package exercicio04;

public class Main {
    public static void main(String[] args) {
        System.out.println(" Teste Conta Corrente ");
        ContaCorrente cc = new ContaCorrente( "Zelda", 1010, 500.0, 200.0);
        System.out.println("Saldo: R$" + cc.getSaldo());

        cc.sacar(700.0);
        System.out.println("Saldo (usando o limite especial): R$" + cc.getSaldo());

        System.out.println("\n--- Teste Conta Poupanca ---");
        ContaPoupanca cp = new ContaPoupanca("Link", 1010, 1000.0);
        System.out.println("Saldo: R$ " + cp.getSaldo());

        cp.sacar(1200.0);
        System.out.println("Saldo (tentando sacar R$1200): R$" + cp.getSaldo());

        cp.renderRendimento(0.01);
        System.out.println("Saldo com rendimento: R$" + cp.getSaldo());
    }
}
